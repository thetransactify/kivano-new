import { useClassNames } from "@/hooks/useClassNames";
import parse from "html-react-parser";
import TextSplit from "./TextSplit";

const SectionTitle = ({
    as: Tag = "h2",
    title,
    className,
    wrapperClass,
}) => {
    const classes = useClassNames();

    const renderTitle =
        typeof title === "string" ? parse(title) : title;

    return (
        <div className={classes("sec-title-wrapper", wrapperClass)}>
            <TextSplit reveal={true} revealLetters={true} revealDelay={0.1}>
                <Tag className={classes("title-text", className)}>
                    {renderTitle}
                </Tag>
            </TextSplit>
        </div>
    );
};

export default SectionTitle;