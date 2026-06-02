import {
    Children,
    cloneElement,
    createElement,
    Fragment,
    isValidElement,
    useCallback,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import "./styles.css";
import { useInView } from "@/hooks/useInView";
import clsx from "clsx";

const calculateStagger = (index, stagger = 40) => {
    return `${index * stagger}ms`;
};

const splitChars = (text) => {
    return text.split("").map((char, index) => (
        <span key={index} className="char inline-block">
            {char}
        </span>
    ));
};

const splitWords = (
    text,
    Tag = "span",
    props = {},
    { shouldSplitChars = true },
) => {
    if (text) {
        return text.split(/(\s+)/).map((word, index) => {
            if (!word.trim()) {
                return word;
            }

            return createElement(
                Tag,
                {
                    key: index,
                    ...props,
                    className: clsx("word inline-block", props.className),
                    "data-word": word,
                },
                shouldSplitChars ? splitChars(word) : word,
            );
        });
    } else {
        return createElement(Tag);
    }
};

const renderSplitContent = (node, { shouldSplitChars = true } = {}) => {
    if (typeof node === "string") {
        return splitWords(node, "span", {}, { shouldSplitChars });
    }
    
    if (Array.isArray(node)) {
        return node.map((child, index) => {
            if (typeof child === "string") {
                return splitWords(child, "span", {}, { shouldSplitChars });
            }

            if (child.type) {
                return (
                    <Fragment key={index}>
                        {splitWords(child.props.children, child.type, child.props, {
                            shouldSplitChars,
                        })}
                    </Fragment>
                );
            }

            return (
                <Fragment key={index}>
                    {renderSplitContent(child, { shouldSplitChars })}
                </Fragment>
            );
        });
    }

    if (isValidElement(node)) {
        return renderSplitContent(node.props.children, {
            shouldSplitChars,
        });
    }

    return node;
};

const flattenWords = (nodes, acc = []) => {
    Children.forEach(nodes, (node) => {
        if (!isValidElement(node)) {
            return;
        }

        if (node.props?.["data-word"]) {
            acc.push(node);
        }

        if (node.props?.children) {
            flattenWords(node.props.children, acc);
        }
    });

    return acc;
};

export const TextSplit = ({
    children,
    reveal = false,
    revealOnce = true,
    revealLetters = false,
    duration = 1.5,
    revealDelay = 0.1,
    wordStagger = 40,
    charStagger = 38,
}) => {
    const containerRef = useRef(null);
    const measureContainerRef = useRef(null);
    const [lines, setLines] = useState([]);
    const [isMeasuring, setIsMeasuring] = useState(true);
    const frameRef = useRef(null);
    const isInView = useInView(containerRef, {
        once: revealOnce,
    });

    const measureChildren = useMemo(() => {
        return Children.map(children, (child) => {
            if (!isValidElement(child)) {
                return child;
            }

            return cloneElement(child, {
                children: renderSplitContent(child.props.children, {
                    shouldSplitChars: false,
                }),
            });
        });
    }, [children]);

    const renderChildren = useMemo(() => {
        return Children.map(children, (child) => {
            if (!isValidElement(child)) {
                return child;
            }

            return renderSplitContent(child.props.children, {
                shouldSplitChars: revealLetters,
            });
        });
    }, [children, revealLetters]);

    const measureLines = useCallback(() => {
        const measureElement = measureContainerRef.current;
        if (!measureElement) return;

        const words = [...measureElement.querySelectorAll("[data-word]")];

        if (!words.length) {
            setIsMeasuring(false);
            return;
        }

        const groupedLines = words.reduce((linesArray, wordElement, index) => {
            if (!wordElement.textContent.trim()) {
                return linesArray;
            }

            const top = Math.round(wordElement.getBoundingClientRect().top);
            const lastLine = linesArray[linesArray.length - 1];

            if (!lastLine || lastLine.top !== top) {
                linesArray.push({
                    top,
                    wordIndexes: [index],
                    // words: [wordElement.outerHTML],
                });
            } else {
                // lastLine.words.push(wordElement.outerHTML);
                lastLine.wordIndexes.push(index);
            }

            return linesArray;
        }, []);

        setLines(groupedLines);

        setIsMeasuring(false);
    }, []);

    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        measureLines();

        const resizeObserver = new ResizeObserver(() => {
            if (frameRef.current) cancelAnimationFrame(frameRef.current);

            setIsMeasuring(true);

            frameRef.current = requestAnimationFrame(() => {
                measureLines();
            });
        });

        resizeObserver.observe(container);

        return () => {
            resizeObserver.disconnect();
            cancelAnimationFrame(frameRef.current);
        };
    }, [measureLines]);

    const splitWordElements = useMemo(() => {
        return flattenWords(renderChildren);
    }, [renderChildren]);

    const renderedLines = useMemo(() => {
        return lines.map((line, lineIndex) => (
            <span
                key={lineIndex}
                className={clsx(
                    "line",
                    lineIndex === lines.length - 1 && "last-line",
                )}
                aria-hidden="true"
            >
                {line.wordIndexes.map((index, wordIndex) => (
                    <Fragment key={index}>
                        {splitWordElements[index]}

                        {wordIndex !== line.wordIndexes.length - 1 && " "}
                    </Fragment>
                ))}
            </span>
        ));
    }, [lines, splitWordElements]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || !reveal) return;

        const words = [...container.querySelectorAll(".word")];
        words.forEach((word, index) => {
            word.style.setProperty("--delay", calculateStagger(index, wordStagger));
        });

        if (revealLetters) {
            const chars = [...container.querySelectorAll(".char")];
            chars.forEach((char, charIndex) => {
                char.style.setProperty(
                    "--delay",
                    calculateStagger(charIndex, charStagger),
                );
            });
        }

        container.style.setProperty("--reveal-delay", `${revealDelay * 1000}ms`);
        container.style.setProperty("--duration", `${duration}s`);

        container.setAttribute(
            "data-text-reveal",
            revealLetters ? "chars" : "words",
        );

        container.setAttribute("data-revealed", isInView ? "true" : "false");
    }, [
        reveal,
        revealDelay,
        revealLetters,
        duration,
        wordStagger,
        charStagger,
        isInView,
        isMeasuring,
    ]);

    return (
        <>
            {isMeasuring && (
                <div
                    ref={measureContainerRef}
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        visibility: "hidden",
                        pointerEvents: "none",
                        inset: 0,
                        zIndex: -1,
                        width: "100%",
                    }}
                >
                    {measureChildren}
                </div>
            )}

            <div ref={containerRef} className="relative" style={{ width: "100%" }}>
                {Children.map(children, (child) => {
                    if (!isValidElement(child)) {
                        return child;
                    }

                    return cloneElement(child, {
                        className: clsx("text-split", child.props.className),
                        children: (
                            <Fragment>
                                <span className="sr-only">{child.props.children}</span>

                                {lines.length ? renderedLines : renderChildren}
                            </Fragment>
                        ),
                    });
                })}
            </div>
        </>
    );
};
