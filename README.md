# Critical Thinking

1. Why handle errors individually?
Each API may fail independently; isolating errors prevents one failure from breaking the entire flow.

2. How do custom error classes help?
They make debugging clearer by distinguishing between network and data problems.

3. When is a retry mechanism useful?
When temporary issues (like network glitches) can be resolved by trying again instead of failing immediately.
