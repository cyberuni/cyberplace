// @ts-check
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://cyberuni.github.io",
  base: "/cyberplace/",
  redirects: {
    // The Motive Model moved to civitas; keep the old URLs working.
    "/motive-model": "https://cyber-uni.github.io/civitas/motive-model/",
    "/motive-model/overview": "https://cyber-uni.github.io/civitas/motive-model/overview/",
    "/motive-model/positions-are-not-roles": "https://cyber-uni.github.io/civitas/motive-model/positions-are-not-roles/",
    "/motive-model/four-actors": "https://cyber-uni.github.io/civitas/motive-model/four-actors/",
    "/motive-model/faces-and-the-gate": "https://cyber-uni.github.io/civitas/motive-model/faces-and-the-gate/",
    "/motive-model/delegates-and-surfaces": "https://cyber-uni.github.io/civitas/motive-model/delegates-and-surfaces/",
    "/motive-model/variants": "https://cyber-uni.github.io/civitas/motive-model/variants/",
    "/motive-model/scenarios": "https://cyber-uni.github.io/civitas/motive-model/scenarios/",
    "/motive-model/recursion": "https://cyber-uni.github.io/civitas/motive-model/recursion/",
    "/motive-model/glossary": "https://cyber-uni.github.io/civitas/motive-model/glossary/",
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        usePolling: true,
      },
    },
  },
  integrations: [
    starlight({
      title: "cyberplace",
      description:
        "Opinionated skills, hooks, and workflows for AI agents — Claude Code, Cursor, Codex, and others.",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/cyberuni/cyberplace",
        },
      ],
      customCss: ["./src/styles/global.css"],
      components: {
        SiteTitle: "./src/components/SiteTitle.astro",
      },
      sidebar: [
        {
          label: "Getting Started",
          items: [
            { label: "Introduction", slug: "getting-started/introduction" },
            { label: "Installation", slug: "getting-started/installation" },
            { label: "Supply Chain", slug: "getting-started/supply-chain" },
          ],
        },
        {
          label: "Agent Configuration",
          items: [
            { label: "Overview", slug: "agent-configuration/overview" },
            {
              label: "Instructions",
              items: [
                {
                  label: "Purpose",
                  slug: "agent-configuration/instruction-purpose",
                },
                {
                  label: "Target",
                  slug: "agent-configuration/instruction-target",
                },
              ],
            },
            {
              label: "Skills",
              items: [
                {
                  label: "Overview",
                  slug: "agent-configuration/skills/overview",
                },
                {
                  label: "Responsibility",
                  slug: "agent-configuration/skills/responsibility",
                },
                { label: "Commands", slug: "agent-configuration/skills/commands" },
                {
                  label: "Direct Invocation Skill",
                  slug: "agent-configuration/skills/direct-skill",
                },
                {
                  label: "Gateway Skill",
                  slug: "agent-configuration/skills/gateway-skill",
                },
                { label: "Persona", slug: "agent-configuration/skills/persona" },
                {
                  label: "Governances",
                  slug: "agent-configuration/skills/governances",
                },
                {
                  label: "Disciplines",
                  slug: "agent-configuration/skills/disciplines",
                },
              ],
            },
          ],
        },
        {
          label: "The Motive Model (moved to civitas)",
          link: "https://cyber-uni.github.io/civitas/motive-model/",
        },
        {
          label: "SDD Workflow",
          items: [
            { label: "Overview", slug: "sdd/overview" },
            { label: "Control Flow", slug: "sdd/control-flow" },
            { label: "The Fleet Metaphor", slug: "sdd/metaphor" },
            { label: "Scenario", slug: "sdd/scenario" },
            { label: "Spec Dependencies", slug: "sdd/spec-dependencies" },
            {
              label: "Spec-Driven Development",
              slug: "sdd/spec-driven-development",
            },
            {
              label: "Test-Driven Development",
              slug: "sdd/test-driven-development",
            },
            { label: "Use Case", slug: "sdd/use-case" },
          ],
        },
        {
          label: "CLI Reference",
          items: [
            { label: "Overview", slug: "cli/overview" },
            { label: "audit", slug: "cli/audit" },
            { label: "governance", slug: "cli/governance" },
            { label: "hook", slug: "cli/hook" },
            { label: "skill", slug: "cli/skill" },
          ],
        },
        {
          label: "Governances",
          items: [
            { label: "Overview", slug: "governances/overview" },
            { label: "Skill Design", slug: "governances/skill-design" },
            {
              label: "Skill Repo Structure",
              slug: "governances/skill-repo-structure",
            },
            {
              label: "Agent Tool Output",
              slug: "governances/agent-tool-output",
            },
            { label: "CLI Resolution", slug: "governances/cli-resolution" },
            { label: "Universal Plugin", slug: "governances/universal-plugin" },
          ],
        },
        {
          label: "Concepts",
          items: [
            { label: "Constraints", slug: "concepts/constraints" },
            { label: "Permissions", slug: "concepts/permissions" },
          ],
        },
        { label: "Glossary", slug: "glossary" },
        {
          label: "ACED",
          items: [
            { label: "Overview", slug: "aced/overview" },
            { label: "init-aced", slug: "aced/init-aced" },
            { label: "define-skill", slug: "aced/define-skill" },
            { label: "define-agent", slug: "aced/define-agent" },
            { label: "define-governance", slug: "aced/define-governance" },
            { label: "skillify", slug: "aced/skillify" },
            { label: "contribute-skill", slug: "aced/contribute-skill" },
            { label: "run", slug: "aced/run" },
            { label: "add-scenario", slug: "aced/add-scenario" },
            { label: "compare", slug: "aced/compare" },
            { label: "improve", slug: "aced/improve" },
            { label: "report", slug: "aced/report" },
          ],
        },
        {
          label: "Quill",
          items: [
            { label: "Overview", slug: "quill/overview" },
            { label: "Doc Eval Model", slug: "quill/doc-eval-model" },
            { label: "Production Chain", slug: "quill/production-chain" },
            { label: "init-quill", slug: "quill/init-quill" },
            {
              label: "Builder Bar — Spec Gate",
              slug: "quill/quill-builder-spec",
            },
            {
              label: "Builder Bar — Impl Gate",
              slug: "quill/quill-builder-impl",
            },
          ],
        },
        {
          label: "cyberlegion",
          items: [
            { label: "Overview", slug: "cyberlegion/overview" },
            {
              label: "CLI Architecture (target)",
              slug: "cyberlegion/architecture",
            },
          ],
        },
        {
          label: "Disciplines",
          items: [
            {
              label: "Commit Discipline",
              slug: "disciplines/commit-discipline",
            },
          ],
        },
        {
          label: "universal-plugin",
          items: [
            {
              label: "Introduction",
              slug: "universal-plugin/getting-started/introduction",
            },
            {
              label: "Installation",
              slug: "universal-plugin/getting-started/installation",
            },
            { label: "CLI Overview", slug: "universal-plugin/cli/overview" },
            { label: "build", slug: "universal-plugin/cli/build" },
          ],
        },
      ],
    }),
  ],
});
