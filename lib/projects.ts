export type Project = {
  title: string;
  context: string;
  problem: string;
  approach: string;
  result: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: 'Standardizing CI/CD with reusable GitHub Actions',
    context: 'Enterprise delivery organization, many solutions on a shared platform',
    problem:
      'Delivery workflows varied from solution to solution, so pipeline behavior was hard to reason about and consistent quality, security, and compliance checks took manual effort to maintain.',
    approach:
      'Contributed reusable GitHub Actions so every solution ran the same pipeline. Added SonarCloud scanning to surface vulnerabilities early, automated test runs with visible coverage, and built tooling to detect third-party libraries, check license acceptability, and generate third-party notices.',
    result:
      'More consistent developer workflows, less manual review, and a delivery organization that can hold a common bar for quality, security, and compliance.',
    tags: ['GitHub Actions', 'CI/CD', 'SonarCloud', 'Automation', 'DevEx'],
  },
  {
    title: 'Refactoring data-heavy processing for performance and clarity',
    context: 'Core processing area of a long-lived .NET and SQL system',
    problem:
      'A core processing area became hard to reason about as data grew. The slowdowns and reliability issues came less from database volume than from the shape and lifecycle of in-memory data during processing.',
    approach:
      'Revisited the requirements to confirm what the system actually needed to support, then reworked the key class behind the processing. Introduced supporting model classes to separate responsibilities and refactored adjacent code to reduce complexity.',
    result:
      'A cleaner design that performs better and that the team can change with confidence.',
    tags: ['C#', '.NET', 'SQL', 'Performance', 'Refactoring'],
  },
  {
    title: 'Connecting support tickets into a system-level resolution',
    context: 'Recurring customer issues spread across separate support tickets',
    problem:
      'Several support tickets looked unrelated, but together they pointed to a larger system behavior issue. Nobody had agreed what the expected behavior was, so each ticket was handled in isolation.',
    approach:
      'Reviewed tickets across a short period to find the pattern, then compiled the issues, expected behaviors, and possible resolution paths. Led a session with the product team, the original solution architect, and the customer to agree on workarounds and longer-term fixes with clear owners.',
    result:
      'Stakeholders aligned, ambiguity dropped, and the conversation moved from handling single tickets to resolving the system behavior behind them.',
    tags: ['Leadership', 'Root Cause Analysis', 'Customer Support', 'Architecture', 'Communication'],
  },
];
