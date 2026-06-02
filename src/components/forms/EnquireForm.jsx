import { getMailerSettings } from "@/mailerSettings";
import { useRef } from "react";
import IntlTelInputField from "./IntlTelInputField";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { useClassNames } from "@/hooks/useClassNames";

const EnquireForm = () => {
    const formRef = useRef(null);
    const classes = useClassNames();

    const {
        formData,
        handleChange,
        handleSubmit,
        intlTelInputRef,
        formValidation,
        setFormValidation,
        setFormData,
        isSubmitting
    } = useFormSubmit({
        initialData: {
            fullName: "",
            email: "",
            phone: "",
            address: "",
        },

        fieldLabels: {
            fullName: "Full Name",
            email: "Email Address",
            phone: "Phone Number",
            address: "Address",
        },

        handleValidation: (fields, intlTelInputRef) => {
            const validation = {};
            const isEmpty = (v) => !v || !String(v).trim();

            if (isEmpty(fields.fullName)) {
                validation.fullName = {
                    isInvalid: true,
                    error: "Full name is required.",
                };
            }

            if (!/\S+@\S+\.\S+/.test(fields.email)) {
                validation.email = {
                    isInvalid: true,
                    error: "Valid email is required.",
                };
            }

            if (
                !intlTelInputRef.current ||
                !intlTelInputRef.current.isValidNumber()
            ) {
                validation.phone = {
                    isInvalid: true,
                    error: "Valid phone number is required.",
                };
            }

            if (isEmpty(fields.address)) {
                validation.address = {
                    isInvalid: true,
                    error: "Address is required.",
                };
            }

            return validation;
        },

        emailMethod: "api",
        mailerSetting: getMailerSettings({
            fromName: "Website",
            subject: "New enquiry received",
        }),
    });

    const inputBase =
        "w-full px-4 py-3 rounded-xl outline-none transition";

    const errorClass = "border border-red-500";

    return (
        <form
            ref={formRef}
            onSubmit={handleSubmit}
        >

            <div className="flex flex-wrap gap-4">

                <div className="input_wrapper w-full">
                    <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name"
                        value={formData.fullName}
                        onChange={handleChange}
                        className={classes(
                            inputBase,
                            formValidation.fullName?.isInvalid && errorClass
                        )}
                    />
                    {formValidation.fullName?.isInvalid && (
                        <p className="text-red-500 text-sm mt-1">
                            {formValidation.fullName.error}
                        </p>
                    )}
                </div>

                <div className="input_wrapper w-full lg:w-[calc(50%-8px)]">
                    <IntlTelInputField
                        name="phone"
                        intlTelInputRef={intlTelInputRef}
                        setFormData={setFormData}
                        setFormValidation={setFormValidation}
                        className={classes(
                            inputBase,
                            formValidation.phone?.isInvalid && errorClass
                        )}
                    />
                    {formValidation.phone?.isInvalid && (
                        <p className="text-red-500 text-sm mt-1">
                            {formValidation.phone.error}
                        </p>
                    )}
                </div>

                <div className="input_wrapper w-full lg:w-[calc(50%-8px)]">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className={classes(
                            inputBase,
                            formValidation.email?.isInvalid && errorClass
                        )}
                    />
                    {formValidation.email?.isInvalid && (
                        <p className="text-red-500 text-sm mt-1">
                            {formValidation.email.error}
                        </p>
                    )}
                </div>

                <div className="input_wrapper w-full">
                    <textarea
                        name="address"
                        rows="4"
                        placeholder="Address"
                        value={formData.address}
                        onChange={handleChange}
                        className={classes(
                            inputBase,
                            "resize-none",
                            formValidation.address?.isInvalid && errorClass
                        )}
                    />
                    {formValidation.address?.isInvalid && (
                        <p className="text-red-500 text-sm mt-1">
                            {formValidation.address.error}
                        </p>
                    )}
                </div>

                <div className="button_wrapper w-full">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                </div>
            </div>
        </form>
    );
};

export default EnquireForm;