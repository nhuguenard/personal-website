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
    context: 'Delivery workflows across solutions in an enterprise delivery organization',
    problem:
      'Delivery workflows varied from solution to solution, so pipeline behavior was hard to reason about and consistent quality, security, and compliance checks took manual effort to maintain.',
    approach:
      'Contributed reusable GitHub Actions that made pipeline behavior more consistent across implementations. Added SonarCloud scanning to surface vulnerabilities early, automated test runs with visible coverage, and built tooling to detect third-party libraries, check license acceptability, and generate third-party notices.',
    result:
      'Improved developer workflow consistency, reduced manual review effort, and a stronger ability to maintain quality, security, and compliance standards.',
    tags: ['GitHub Actions', 'CI/CD', 'SonarCloud', 'Automation', 'DevEx'],
  },
  {
    title: 'Refactoring data-heavy processing for performance and clarity',
    context: 'A key processing class and its supporting models',
    problem:
      'A core processing area became hard to reason about as data grew. The slowdowns and reliability issues came less from database volume than from the shape and lifecycle of in-memory data during processing.',
    approach:
      'Revisited the requirements to confirm what the system actually needed to support, then reworked a key class responsible for complex processing behavior. Introduced supporting model classes to separate responsibilities and make the code easier to understand, and refactored adjacent parts of the system to reduce complexity and improve maintainability.',
    result:
      'A cleaner, more maintainable design with improved performance, and code that is easier to reason about when it changes.',
    tags: ['C#', '.NET', 'SQL', 'Performance', 'Refactoring'],
  },
  {
    title: 'Connecting support tickets into a system-level resolution',
    context: 'Multiple support tickets reviewed across a short period',
    problem:
      'Several support tickets appeared unrelated at first, but together pointed to a larger system behavior issue affecting the customer experience and creating ambiguity around expected outcomes.',
    approach:
      'Reviewed multiple tickets across a short period to identify the broader pattern behind the symptoms, then compiled a structured list of issues, expected behaviors, and possible resolution paths. Brought together product team members, the original solution architect, the customer, and other stakeholders, and aligned the group on temporary workarounds while identifying longer-term fixes and ownership paths.',
    result:
      'Improved alignment across stakeholders, reduced ambiguity, and a shift from isolated ticket handling to system-level resolution.',
    tags: ['Leadership', 'Root Cause Analysis', 'Customer Support', 'Architecture', 'Communication'],
  },
];
