import packageJson from "../../package.json";
import themes from "../../themes.json";
import { history } from "../stores/history";
import { theme } from "../stores/theme";
import { CalcError, evaluate } from "./calc";
import { convert, listSupportedUnits } from "./convert";
import { todoManager } from "./todo";

const hostname = window.location.hostname;

export const commands: Record<string, (args: string[]) => Promise<string> | string> = {
  help: () => {
    const categories = {
      Portfolio: ["about", "experience", "projects", "skills", "education", "certs", "contact"],
      Links: ["github", "linkedin", "email", "resume"],
      System: ["help", "clear", "date", "theme", "banner", "exit"],
      Tools: ["calc", "convert", "todo", "weather"],
      Fun: ["echo", "sudo", "vi", "vim", "emacs"],
    };

    let output = "Available commands:\n\n";

    for (const [category, cmds] of Object.entries(categories)) {
      output += `${category}:\n`;
      output += cmds.map((cmd) => `  ${cmd}`).join("\n");
      output += "\n\n";
    }

    output +=
      'Type "[command] help" or "[command]" without args for more info.';

    return output;
  },
  about: () => `Rajkumar Gupta - Software Engineer
Lead Product Engineer with 6+ years leading high-performing teams in fintech.
Delivered 6+ successful platforms including AI solutions and trading systems.
Frontend (Angular, React) and backend (Python, Node, Java, Go).
Based in Mumbai, India.`,
  experience: () => `Lead Product Engineer @ Dhan (Dec 2023 - Current)
  - Leads an 8-member team
  - Completed 3 platforms: ScanX, DhanHQ, Journal
  - Team lead of the core Dhan Web Platform

Software Engineer @ Flair Labs (Sep 2020 - Current)
  - Star performer recognition every year
  - Led a 6-member team
  - Completed 3 AI projects from inception with the team

System Engineer @ Infosys (Jan 2020 - Sep 2020)
  - Certified in Java, Microservices and Spring
  - Scored 91% in the Infosys training exam

Full Stack Engineer Intern @ Credence Analytics (Sep 2019 - Dec 2019)
  - Built a trading site dashboard used by many users
  - Prototyped a file backup and restoration system`,
  projects: () => `01 PDF Stamping tool  [Angular, Fabric.js]
   Single-page PWA to navigate, transform, and add stamps, text and
   shapes to PDFs, then save the modified PDF.

02 Augmented Surveyor  [Angular, Flask, Socket.io, Electron, PyInstaller, YOLOv8]
   Desktop and web app for corrosion detection in videos, images and
   webcam streams. Renders corrosion points in a 3D point cloud.

03 Smart PDF Reader  [Angular, Ionic, Flask, Elasticsearch, PostgreSQL, RoBERTa]
   Book reader with semantic and context search, backed by a
   high-performance ETL pipeline that uses an AI model.

04 QR Scanner  [HTML, JavaScript, jsQR]
   Live camera QR scanning in the browser, with photo fallback.
   Try it: https://files.instinct.com/j3533l85gy1w-qr-scanner-camera-se-scan-karo`,
  skills: () => `Languages:   Java, Python, JavaScript, Go
Frontend:    Angular, Ionic, React
Backend:     Flask, FastAPI, Flask-SocketIO, Node, Express, Spring Boot, Fiber
Database:    MySQL, Postgres, Elasticsearch, MongoDB
Low code:    Power Apps, Power Automate
ML:          Machine Learning, Computer Vision, NLP`,
  education: () => `B.E (Information Technology) - Xavier Institute of Engineering (University of Mumbai), CGPA 7.13
HSC - T.P Bhatia College (Maharashtra Board), 62.7%
SSC - Shri Raghubir Madhyamik Vidyalaya (Maharashtra Board), 87.09%`,
  certs: () => `Machine Learning - Stanford Online (ID: T53X2QWTKHCE)
Neural Networks and Deep Learning - DeepLearning.AI (ID: C6PM9VUX62JS)
Improving Deep Neural Networks: Hyperparameter Tuning, Regularization
and Optimization - DeepLearning.AI (ID: PATSKCB7RBLW)`,
  message: () => { window.location.href = "/contact.html"; return "Opening contact form..."; },
  contact: () => `Type message to open the contact form.
Email:    rajkumargupta9615@gmail.com
GitHub:   github.com/princ09
LinkedIn: linkedin.com/in/princ09`,
  github: () => {
    window.open("https://github.com/princ09", "_blank");
    return "Opening github.com/princ09...";
  },
  linkedin: () => {
    window.open("https://linkedin.com/in/princ09", "_blank");
    return "Opening linkedin.com/in/princ09...";
  },
  resume: () => "Resume PDF will be linked here once the site is published.",
  hostname: () => hostname,
  whoami: () => "guest",
  date: () => new Date().toLocaleString(),
  vi: () => `why use vi? try 'emacs'`,
  vim: () => `why use vim? try 'emacs'`,
  emacs: () => `why use emacs? try 'vim'`,
  echo: (args: string[]) => args.join(" "),
  sudo: (args: string[]) => {
    window.open("https://www.youtube.com/watch?v=dQw4w9WgXcQ");

    return `Permission denied: unable to run the command '${args[0]}' as root.`;
  },
  theme: (args: string[]) => {
    const usage = `Usage: theme [args].
    [args]:
      ls: list all available themes
      set: set theme to [theme]

    [Examples]:
      theme ls
      theme set gruvboxdark
    `;
    if (args.length === 0) {
      return usage;
    }

    switch (args[0]) {
      case "ls": {
        let result = themes.map((t) => t.name.toLowerCase()).join(", ");
        result += `You can preview all these themes here: ${packageJson.repository.url}/tree/master/docs/themes`;

        return result;
      }

      case "set": {
        if (args.length !== 2) {
          return usage;
        }

        const selectedTheme = args[1];
        const t = themes.find((t) => t.name.toLowerCase() === selectedTheme);

        if (!t) {
          return `Theme '${selectedTheme}' not found. Try 'theme ls' to see all available themes.`;
        }

        theme.set(t);

        return `Theme set to ${selectedTheme}`;
      }

      default: {
        return usage;
      }
    }
  },
  repo: () => {
    window.open(packageJson.repository.url, "_blank");

    return "Opening repository...";
  },
  clear: () => {
    history.set([]);

    return "";
  },
  email: () => {
    window.open(`mailto:rajkumargupta9615@gmail.com`);

    return `Opening mailto:rajkumargupta9615@gmail.com...`;
  },
  weather: async (args: string[]) => {
    const city = args.join("+");

    if (!city) {
      return "Usage: weather [city]. Example: weather Brussels";
    }

    const weather = await fetch(`https://wttr.in/${city}?ATm`);

    return weather.text();
  },
  exit: () => {
    return "Please close the tab to exit.";
  },
  curl: async (args: string[]) => {
    if (args.length === 0) {
      return "curl: no URL provided";
    }

    const url = args[0];

    try {
      const response = await fetch(url);
      const data = await response.text();

      return data;
    } catch (error) {
      return `curl: could not fetch URL ${url}. Details: ${error}`;
    }
  },
  banner: () => `
=========================================
  Rajkumar Gupta | Software Engineer
  Lead Product Engineer @ Dhan
=========================================

Type 'help' to see list of available commands. Try 'about' or 'projects'.
`,
  todo: (args: string[]) => {
    const usage = `Usage: todo [command] [args]

Commands:
  add <text>     Add a new todo
  ls [filter]    List todos (filter: all, completed, pending)
  done <id>      Mark todo as completed
  rm <id>        Remove a todo
  clear [completed]  Clear todos (add 'completed' to clear only completed)
  stats          Show todo statistics

Examples:
  todo add Buy groceries
  todo ls
  todo ls pending
  todo done 1
  todo rm 2
  todo clear completed`;

    if (args.length === 0) {
      return usage;
    }

    const [subCommand, ...subArgs] = args;

    switch (subCommand) {
      case "add":
        if (subArgs.length === 0) {
          return "Error: Please provide todo text. Example: todo add Buy milk";
        }
        return todoManager.add(subArgs.join(" "));

      case "ls":
      case "list":
        const filter = subArgs[0] as
          | "all"
          | "completed"
          | "pending"
          | undefined;
        if (filter && !["all", "completed", "pending"].includes(filter)) {
          return "Error: Invalid filter. Use: all, completed, or pending";
        }
        return todoManager.list(filter);

      case "done":
      case "complete":
        const completeId = parseInt(subArgs[0]);
        if (isNaN(completeId)) {
          return "Error: Please provide a valid todo ID number";
        }
        return todoManager.complete(completeId);

      case "rm":
      case "remove":
      case "delete":
        const removeId = parseInt(subArgs[0]);
        if (isNaN(removeId)) {
          return "Error: Please provide a valid todo ID number";
        }
        return todoManager.remove(removeId);

      case "clear":
        const onlyCompleted = subArgs[0] === "completed";
        return todoManager.clear(onlyCompleted);

      case "stats":
        return todoManager.stats();

      default:
        return `Unknown todo command: ${subCommand}\n\n${usage}`;
    }
  },
  calc: (args: string[]) => {
    const usage = `Usage: calc <expression>

Examples:
  calc 2+2
  calc (3 + 4) * 2 - 1
  calc 100 / 7

Supported: + - * / % and parentheses.`;

    if (args.length === 0) {
      return usage;
    }

    const expr = args.join(" ").trim();
    if (expr === "") {
      return usage;
    }

    try {
      const result = evaluate(expr);
      return result.toString();
    } catch (e) {
      if (e instanceof CalcError) {
        return e.message;
      }
      return `error: ${(e as Error).message}`;
    }
  },
  convert: (args: string[]) => {
    const usage = `Usage: convert <value> <from> to <to>

Examples:
  convert 100 km to mi
  convert 0 C to F
  convert 1 GiB to MiB

Supported units:
${listSupportedUnits()}`;

    if (args.length === 0) {
      return usage;
    }
    if (args.length !== 4 || args[2] !== "to") {
      return usage;
    }

    const value = Number(args[0]);
    if (Number.isNaN(value)) {
      return `error: '${args[0]}' is not a valid number`;
    }

    const result = convert(value, args[1], args[3]);
    if (!result.ok) {
      return result.error;
    }
    return `${value} ${result.fromUnit} = ${result.value} ${result.toUnit}`;
  },
};
