# MARS: Multi-Agent Resolution System

Two AI agents, one for an online shop and one for its courier, work a customer's delivery complaint together and agree on a fair response. Built as the main deliverable of my Design Thinking for AI coursework (MSc AI, Imperial College London), around a framework we called the Three-B Resolution Architecture.

**[Try the live demo](https://jouzou-m.github.io/mars-demo/)**. All customers, orders and companies are made up.

## What happens when a customer writes in

1. **Read the message.** A keyword classifier decides whether it is a complaint or a question, whether it is about the delivery or the product, and how upset the customer is. Delivery complaints, and product complaints with signs of transit damage, go to both agents.
2. **Each agent checks its own records, at the same time.** The shop agent reads the customer's profile and order (TechMart); the courier agent reads the tracking history (SwiftShip). Each writes up its findings and a recommendation.
3. **They negotiate.** Each agent sees the other's findings, then states who it thinks is liable, how believable the claim is, and what it commits to do.
4. **One joint verdict.** A synthesis step merges both sides into one structured result: is the claim plausible, suspicious or confirmed; who is liable; how consistent the evidence is; how urgent it is; and what kind of case it is (stolen, damaged, wrong item, late, misdelivered, suspected fraud).
5. **Pick the response.** A 2x2 decision matrix crosses how legitimate the claim looks with how valuable the customer relationship is (loyalty tier, lifetime value, fraud risk) and picks one of four paths:
   - **A, Full Flex:** instant, generous fix, no proof asked.
   - **B, Trust Extension:** benefit of the doubt, with soft safeguards.
   - **C, Standard:** by the book, as policy says.
   - **D, Protective Caution:** proof required first; account flagged.

   The customer gets a reply written for that path.

The screen shows all of this live: the customer's chat on one side, the two agents' reasoning in columns, and the decision matrix lighting up.

## Two modes

- **Demo:** five scripted cases play out with no API key, one for each path and more: a stolen parcel from a loyal customer (A), a damaged mug set (B), a late laptop delivery for a top-tier customer (A), a wrong item (C), and a stolen-parcel claim from a high fraud-risk account (D).
- **Live AI:** the same pipeline runs on Google Gemini. Paste your own Gemini API key in Settings. Without a key it falls back to Demo.

## Run it

    npm install
    npm run dev

## Built with

React 19, TypeScript, Vite, Tailwind CSS, Zustand (state), Google Gemini (`@google/genai`).
