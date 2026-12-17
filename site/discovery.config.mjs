export const site = {
  url: "https://spduk.github.io/kishu-stack/",
  name: "Kishu",
  title: "Kishu — AI Workflows & Model Routing for Coding Agents",
  description: "Route coding tasks in Codex, Cursor and Claude Code with Kishu. Follow a handoff, see how shorter briefs can save tokens and try the site checks.",
  repository: "https://github.com/SPDUK/kishu-stack",
  image: "assets/kishu-social.jpg",
  imageAlt: "Kishu. One prompt. A whole team. Four Kishu agents above a moonlit river.",
};

export const questions = [
  {
    question: "What is Kishu?",
    answer: "Kishu is an open-source workflow plugin for AI coding agents. It brings task routing, customizable model roles, design guidance, and ADHD-aware communication together in Kishu mode.",
  },
  {
    question: "Which coding agents does Kishu support?",
    answer: "Kishu provides native plugin entrypoints for Codex, Cursor, and Claude Code, plus a standalone skill export. It works inside your existing agent with the code and tools available in that environment.",
  },
  {
    question: "Can I choose different AI models for different roles?",
    answer: "Yes. Kishu setup helps you choose supported models and reasoning effort for planning, implementation, review, and other roles. Saved preferences guide delegation when it is useful. Available models depend on your host. Role preferences leave the model running your current chat unchanged.",
  },
  {
    question: "Can I ask for a plan before Kishu writes code?",
    answer: "Yes. Try “Plan the dashboard migration across three pull requests.” Kishu writes a Markdown checklist with each PR’s scope, dependencies, and verification steps. The bundled checker validates the plan’s structure. Live checks use your configured worker model. Implementation waits for your go-ahead.",
  },
  {
    question: "How can Kishu save tokens?",
    answer: "You can use a frontier model to plan the difficult parts and a faster coding agent to carry out the plan. A focused brief can save tokens by leaving out unrelated chat history. Savings depend on which steps need that context.",
  },
  {
    question: "What happens on a simple task?",
    answer: "Kishu can handle a quick question or a small edit in your current chat. It brings in another agent when the work benefits from a separate assignment and your host and instructions allow it.",
  },
];
