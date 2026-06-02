export const DEFAULT_MAILER_SETTINGS = {
    fromName: "Synergy Website Website",
    sendTo: [{ email: "thecoderashok@gmail.com", name: "Sales Team" }],
    sendToCC: [],
    subject: "New Enquiry from Website",
};

export const getMailerSettings = (overrides = {}) => ({
    ...DEFAULT_MAILER_SETTINGS,
    sendTo:
        overrides.sendTo ??
        DEFAULT_MAILER_SETTINGS.sendTo.map((recipient) => ({ ...recipient })),
    sendToCC:
        overrides.sendToCC ??
        DEFAULT_MAILER_SETTINGS.sendToCC.map((recipient) => ({ ...recipient })),
    ...overrides,
});
