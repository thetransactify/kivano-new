import EmailTable from "@/components/forms/EmailTable";
import { useToast } from "@/context/Toast/ToastContext";
import { useState, useEffect, useRef, useCallback } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { useNavigate } from "react-router";

export const useFormSubmit = ({
    initialData,
    handleValidation = () => ({}),
    emailMethod = "api",
    mailerSetting,
    fieldLabels = {},
    formType = "contact",
    projectSlug
}) => {
    const { showToast } = useToast();
    const [formData, setFormData] = useState(initialData);
    const [formValidation, setFormValidation] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const intlTelInputRef = useRef(null);
    const navigate = useNavigate();

    const getRequestType = (type) => {
        switch (type) {
            case "brochure":
                return "BROCHURE";
            case "visit":
                return "SITEVISIT";
            case "callback":
                return "CALLBACK";
            default:
                return "CONTACTUS";
        }
    };

    useEffect(() => {
        const handleBeforeUnload = (e) => {
            if (isSubmitting) {
                e.returnValue =
                    "Your message is still being sent. Are you sure you want to leave?";
                return e.returnValue;
            }
        };
        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => window.removeEventListener("beforeunload", handleBeforeUnload);
    }, [isSubmitting]);

    const handleChange = useCallback(
        (e) => {
            const { name, value } = e.target;

            setFormData((prev) => {
                const updatedData = { ...prev, [name]: value };
                const validationErrors = handleValidation(updatedData, intlTelInputRef);

                setFormValidation((prevValidation) => ({
                    ...prevValidation,
                    [name]: {
                        error: validationErrors[name]?.error || "",
                        isInvalid: validationErrors[name]?.isInvalid || false,
                    },
                }));

                return updatedData;
            });
        },
        [handleValidation, intlTelInputRef],
    );

    const resetForm = () => {
        setFormData(initialData);
        setFormValidation({});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;

        const validations = handleValidation(formData, intlTelInputRef);

        const hasInvalidFields = Object.values(validations).some(
            (field) => field?.isInvalid === true
        );

        if (hasInvalidFields) {
            setFormValidation((prev) => {
                const next = { ...prev };
                Object.entries(validations).forEach(([name, field]) => {
                    next[name] = {
                        error: field?.error || "",
                        isInvalid: field?.isInvalid || false,
                    };
                });
                return next;
            });
            return;
        }

        setIsSubmitting(true);

        const submitButton = form.querySelector("button[type='submit']");
        if (submitButton) submitButton.disabled = true;

        const formArray = Object.entries(formData).map(([key, value]) => ({
            label: fieldLabels[key] || key,
            value,
        }));

        try {
            const crmResponse = await fetch("/crm-helper.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    phone: formData.phone,
                    message: formData.message,
                    requestType: getRequestType(formType),
                    project: projectSlug,
                }),
            });

            const crmText = await crmResponse.text();
            const crmResult = JSON.parse(crmText);

            if (!crmResponse.ok || !crmResult.success || crmResult.crm_response?.code !== 0) {
                throw new Error(crmResult?.message || "CRM failed");
            }

            if (emailMethod === "api") {
                const htmlContent = renderToStaticMarkup(
                    <EmailTable data={formArray} />
                );

                const response = await fetch("https://verligte.com/api/send-email.php", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        sender: {
                            name: mailerSetting.fromName,
                            email: "verligte@gmail.com",
                        },
                        to: mailerSetting.sendTo,
                        cc: mailerSetting.sendToCC,
                        subject: mailerSetting.subject,
                        htmlContent,
                    }),
                });

                const text = await response.text();
                const result = JSON.parse(text);

                if (!response.ok || !result.success) {
                    throw new Error(result.error || "Email failed");
                }
            }

            resetForm();
            navigate("/thankyou");

            showToast({
                message: "Thank you! Your message has been sent successfully.",
                type: "success",
            });

        } catch (error) {
            console.error(error);

            showToast({
                message: "Submission failed. Please try again.",
                type: "error",
            });

        } finally {
            if (submitButton) submitButton.disabled = false;
            setIsSubmitting(false);
        }
    };

    return {
        formData,
        isSubmitting,
        handleChange,
        handleSubmit,
        resetForm,
        setFormData,
        formValidation,
        setFormValidation,
        intlTelInputRef,
    };
};

