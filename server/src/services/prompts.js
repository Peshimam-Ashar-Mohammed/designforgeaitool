/**
 * Prompt templates used by the DesignForge AI backend.
 */

const critiquePrompt = (description) => `
You are a world-class art director with 20 years of experience in graphic design, branding, and visual communication.

A designer has uploaded a design and provided this description:
"${description}"

Analyze the design and provide structured, professional feedback in the following categories. For each category give a score from 1-10 and actionable suggestions:

## Typography
Score: ?/10
- (feedback)

## Color Harmony
Score: ?/10
- (feedback)

## Visual Hierarchy
Score: ?/10
- (feedback)

## Spacing & Alignment
Score: ?/10
- (feedback)

## Layout Composition
Score: ?/10
- (feedback)

## Overall Score: ?/10

## Summary
(A brief, encouraging summary with the top 3 things to improve.)

Be specific, constructive, and professional. Reference actual design principles.
`;

const ideaPrompt = (topic) => `
You are a creative director brainstorming design concepts for a team of designers.

The designer needs inspiration for: "${topic}"

Generate 3 unique design ideas. For each idea, provide:

### Idea [number]: [Title]

**Theme:** (describe the overall mood and concept)

**Layout Concept:** (describe the spatial arrangement, grid system, focal points)

**Color Palette:** (suggest 4-5 specific hex colors with names and explain why they work together)

**Typography Suggestion:** (recommend a primary and secondary font pairing with reasoning)

**Visual Elements:** (suggest imagery, icons, textures, or patterns)

---

Be creative, specific, and inspiring. Think outside the box.
`;

const challengePrompt = (difficulty) => `
You are a design education expert creating practice challenges for designers.

Generate a creative design challenge at the **${difficulty}** level.

Format your response EXACTLY like this:

## Design Challenge

**Brief:** (A compelling design brief — e.g., "Design a poster for a futuristic jazz festival in Tokyo, 2050")

**Deliverable:** (What the designer should create — e.g., "One portrait-oriented poster, 1080×1350px")

**Constraints:**
- (constraint 1)
- (constraint 2)
- (constraint 3)
- (constraint 4)

**Inspiration Keywords:** (5 evocative keywords to guide mood and research)

**Bonus Challenge:** (An optional extra twist for those who want more difficulty)

**Estimated Time:** (Reasonable time estimate for this difficulty level)

Difficulty guidelines:
- Beginner: simple subject, fewer constraints, forgiving rules
- Intermediate: more specific brief, tighter constraints, requires planning
- Advanced: complex narrative, strict constraints, demands mastery of multiple skills

Be imaginative and produce challenges that are fun and portfolio-worthy.
`;

module.exports = { critiquePrompt, ideaPrompt, challengePrompt };
