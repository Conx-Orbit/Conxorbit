// Both destinations are standalone HTML documents in public/.
export const audit = {
  label: "Free AI Audit",
  href: "/ai-audit/",
  reloadDocument: true,
  description: "Find three tasks to automate in a 30-minute call.",
  audience: "For business teams",
  body: "Walk us through your daily work on a 30-minute call. We’ll send you a written summary of three tasks worth automating.",
  action: "Get a Free AI Audit",
};

export const checker = {
  label: "Spec Trap Checker",
  href: "/spec-checker/",
  reloadDocument: true,
  description: "Flag costly clauses before you submit a bid.",
  audience: "For estimators",
  body: "Paste a glazing or roofing spec to flag potential costs and get questions to send before bid day. Results appear instantly, with no sign-up.",
  action: "Check My Specifications",
};

export const freeTools = [audit, checker];
