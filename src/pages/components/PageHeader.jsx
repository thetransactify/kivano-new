import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import TextSplit from "@/components/TextSplit";
import { useClassNames } from "@/hooks/useClassNames";
import parse from "html-react-parser";

const PageHeader = ({
    pageTitle,
    description,
    starsChildren,
    sectionClassName,
    titleClassName,
    children
}) => {
    const classes = useClassNames();

    const renderTitle =
        typeof pageTitle === "string" ? parse(pageTitle) : pageTitle;

    return (
        <section className={classes("page_header", sectionClassName)}>
            {starsChildren}

            <div className="container">
                <div className="title_wrapper relative w-full">
                    <TextSplit reveal={true} revealLetters={true}>
                        <h1 className={classes("page_title", titleClassName)}>
                            {renderTitle}
                        </h1>
                    </TextSplit>
                </div>

                {(description || children) && (
                    <ScrollReveal direction="fade-up" offset={40} delay={0.4}>
                        <div className="inner-wrapper w-full flex flex-col items-center gap-[1rem]">
                            {description && (
                                <p className="desc_text">{description}</p>
                            )}

                            {children}
                        </div>
                    </ScrollReveal>
                )}

            </div>
        </section>
    );
};

export default PageHeader;
