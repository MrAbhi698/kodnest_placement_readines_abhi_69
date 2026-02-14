
import { analyzeJD } from './src/utils/analyzer';

const testJD = `
We are looking for a Software Engineer with experience in React, Node.js, and Python.
You should be familiar with SQL databases like PostgreSQL.
AWS knowledge is a plus.
`;

const result = analyzeJD("TestCorp", "Developer", testJD);

console.log("ID:", result.id);
console.log("Extracted Skills:", JSON.stringify(result.extractedSkills, null, 2));

if (!result.id || result.id.length < 10) {
    console.error("FAIL: ID generation failed");
    process.exit(1);
}

console.log("Test Completed");
