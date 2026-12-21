// Canonical blog taxonomy. Legacy posts used dozens of overlapping category
// names and hundreds of one-off tags; fold them into small, stable sets so
// archive pages stay useful and old URLs can redirect to their new home.
export const categoryGroups = [
  { slug: "cybersecurity", name: "Cybersecurity", members: ["cybersecurity"] },
  { slug: "ai", name: "AI", members: ["ai", "artificial-intelligence", "large-language-models", "tools"] },
  { slug: "java-jvm", name: "Java & JVM", members: ["java", "java-concepts", "java-programming", "java-ee", "spring-framework", "concurrency", "memory", "java-performance", "libraries", "groovy", "groovy-concepts", "grails", "grails-development", "grails-tips"] },
  { slug: "javascript-web", name: "JavaScript & Web", members: ["javascript", "javascript-concepts", "javascript-insights", "jquery", "jquery-development", "jquery-tutorials", "react-js", "html5", "web-development"] },
  { slug: "design-patterns", name: "Design patterns", members: ["design-patterns", "java-design-patterns"] },
  { slug: "software-engineering", name: "Software engineering", members: ["software-engineering", "software-development", "software-architecture", "best-practices", "design-principles", "programming", "programming-techniques", "programming-philosophy", "programming-languages", "programming-tools", "functional-programming-concepts", "performance-tuning", "version-control", "apache-solr", "apache-nutch", "book-reviews", "how-to", "game-development"] },
  { slug: "database", name: "Database", members: ["database", "database-design", "database-programming"] },
  { slug: "oracle", name: "Oracle & PL/SQL", members: ["oracle", "oracle-plsql", "oracle-forms", "plsql", "oracle-adf", "adf", "adf-development", "jdeveloper-tips", "jdeveloper-adf", "jdeveloper-extensions"] },
  { slug: "xml", name: "XML & XSLT", members: ["xml", "xml-concepts", "xml-transformation", "xslt-concepts", "xslt-tutorials"] },
  { slug: "cloud-devops", name: "Cloud & DevOps", members: ["cloud-computing", "aws", "aws-cloud", "terraform", "serverless", "devops", "google-app-engine"] },
  { slug: "android", name: "Android", members: ["android-development"] },
  { slug: "blockchain", name: "Blockchain", members: ["blockchain", "blockchain-concepts", "ethereum-development"] },
  { slug: "career", name: "Career", members: ["career-advice", "market-analysis", "interviews"] },
];

export const tagGroups = [
  { slug: "ai", name: "AI", members: ["ai", "llms", "llm", "machine-learning", "artificial-intelligence", "large-language-models", "prompt-engineering", "transfer-learning", "nlp", "rag", "tools", "agents", "agentic-ai", "agent-framework", "amplifier", "claude-code", "python"] },
  { slug: "cybersecurity", name: "Cybersecurity", members: ["ai-security", "cybersecurity-strategy", "devsecops", "application-security", "ci-cd", "privacy", "network-security", "local-ai", "threat-detection", "home-lab", "detection-engineering", "soc"] },
  { slug: "java", name: "Java", members: ["override", "references", "java", "java8", "jvm", "jdbc", "generics", "type-erasure", "bridge-methods", "polymorphism", "object-oriented", "oo", "oop", "object-oriented-programming", "anonymous-classes", "effective-java", "streams", "collections", "arrays", "array", "this", "function-context", "objects", "functions", "wrapper"] },
  { slug: "concurrency", name: "Concurrency", members: ["concurrency", "multithreading", "threads", "threadlocal", "blocking-queue", "deadlocks"] },
  { slug: "performance", name: "Performance", members: ["performance", "performance-optimization", "optimization", "optimisation", "profiling", "memory", "memory-management", "memory-leak", "memory-leaks", "garbage-collection", "outofmemoryerror", "permgen", "heap-space", "jmap", "jstack", "jconsole", "visualvm", "caching"] },
  { slug: "design-patterns", name: "Design patterns", members: ["custom-implementation", "design-patterns", "design-pattern", "template-method", "template-method-pattern", "observer-pattern", "strategy-pattern", "creational-patterns", "factory-method", "abstract-factory", "command-pattern", "facade-pattern", "session-facade", "builder-pattern", "decorator", "visitor", "plugin", "plugins"] },
  { slug: "clean-code", name: "Clean code", members: ["clean-code", "refactoring", "code-quality", "software-craftsmanship", "best-practices", "solid", "design-principles", "object-oriented-design", "software-design", "software-complexity", "professionalism"] },
  { slug: "software-engineering", name: "Software engineering", members: ["tutorial", "library", "conditional-logic", "software-engineering", "architecture", "distributed-systems", "agile", "prototyping", "testing", "unit-testing", "debugging", "errors", "development", "programming", "programming-languages", "apache", "solr", "nutch", "web-crawling", "code-interview", "integration"] },
  { slug: "computer-science", name: "Computer science", members: ["recursion", "struct", "dynamic-programming", "memoization", "computer-science", "compilers", "compiler", "program-verification", "niklaus-wirth", "modula-2", "pascal", "oberon", "ward-cunningham", "barbara-liskov", "liskov-substitution-principle", "scheme", "lisp", "sicp", "functional-programming", "functionalprogramming", "dynamic-language", "dynamic-typing", "regular-expressions", "operators", "education"] },
  { slug: "career", name: "Career", members: ["career-advice", "job-market", "salary-analysis", "slovakia", "interviews", "qcon", "books"] },
  { slug: "javascript-web", name: "JavaScript & Web", members: ["templates", "douglas-crockford", "routing", "javascript", "jquery", "closures", "callbacks", "asynchronous", "promises", "ajax", "dynamic-loading", "generator", "custom-events", "json", "nodejs", "react", "canvas", "animation", "html2canvas", "html5", "html", "front-end", "frontend", "web", "web-development", "pdf", "pdfmake", "export", "rss", "rome", "jdom", "2d-game", "koch-snowflake", "fractal", "game-development", "hexxagon"] },
  { slug: "xml", name: "XML & XSLT", members: ["xml", "xslt", "xpath", "transformation", "saxon", "dom", "xml-configuration"] },
  { slug: "java-ee", name: "Java EE", members: ["java-ee", "jsp", "servlets", "mvc", "controllers", "file-upload", "custom-data-source", "view-object", "viewobject", "navigation", "databinding"] },
  { slug: "oracle", name: "Oracle & PL/SQL", members: ["oracle", "plsql", "pl-sql", "cursors", "ref-cursor", "nested-table", "nested-tables", "associative-arrays", "varray", "anydata", "anytype", "stored-procedure", "dynamic-sql", "where-clause", "querying"] },
  { slug: "oracle-adf", name: "Oracle ADF & Forms", members: ["adf", "jdeveloper", "adf-faces", "oracle-forms", "excel", "word", "webutil", "ole2", "fusion-web-application", "faces", "extension", "jsf"] },
  { slug: "database", name: "Database", members: ["database", "sql"] },
  { slug: "spring", name: "Spring", members: ["spring", "beans", "dependency-injection", "ioc", "inversion-of-control"] },
  { slug: "groovy-grails", name: "Groovy & Grails", members: ["groovy", "grails", "gsp"] },
  { slug: "android", name: "Android", members: ["android", "mobile-development", "activity-lifecycle", "google-analytics", "logging", "context", "remote", "application"] },
  { slug: "blockchain", name: "Blockchain", members: ["blockchain", "smart-contracts", "ethereum", "truffle", "solidity", "web3", "decentralized-web"] },
  { slug: "cloud-devops", name: "Cloud & DevOps", members: ["automation", "aws", "aws-lambda", "lambda", "api-gateway", "alb", "ecs", "fargate", "load-balancing", "cloud", "cloud-computing", "serverless", "faas", "azure-functions", "terraform", "devops", "ansible", "nginx", "opensearch", "kibana", "reverse-proxy", "api", "backend", "google-app-engine", "gae", "long-polling", "push-technology"] },
  { slug: "version-control", name: "Version control", members: ["version-control", "svn", "reverse-merge", "revision", "revert"] },
];
