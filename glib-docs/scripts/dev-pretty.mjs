import { spawn } from "node:child_process";
import { createInterface } from "node:readline";

const args = process.argv.slice(2);

const color = {
	reset: "\x1b[0m",
	pink: "\x1b[38;2;240;112;176m",
	green: "\x1b[38;2;110;231;183m",
	blue: "\x1b[38;2;124;196;255m",
};

const paint = (shade, text) => `${color[shade]}${text}${color.reset}`;
const stripAnsi = (text) => text.replace(/\x1B\[[0-9;]*m/g, "");

const child = spawn("astro", ["dev", ...args], {
	stdio: ["inherit", "pipe", "pipe"],
	env: process.env,
});

const startup = {
	localUrl: "",
	networkUrl: "",
	readyMs: "",
	announced: false,
};

console.log(paint("pink", "\nGLIB DOCS DEV"));
console.log(paint("blue", "starting Astro dev server...\n"));

function printStartupSummary() {
	if (startup.announced || !startup.readyMs) return;
	startup.announced = true;

	console.log(paint("green", "server ready"));
	if (startup.localUrl) console.log(`${paint("pink", "local")}   ${startup.localUrl}`);
	if (startup.networkUrl) console.log(`${paint("blue", "network")} ${startup.networkUrl}`);
	console.log(`${paint("green", "ready")}   ${startup.readyMs}\n`);
	console.log(paint("blue", "watching for changes..."));
}

function handleLine(rawLine, source) {
	const line = stripAnsi(rawLine).trim();
	if (!line) return;

	if (line.includes("Local") && line.includes("http")) {
		const match = line.match(/https?:\/\/[^\s)]+/);
		if (match) {
			startup.localUrl = match[0];
			if (startup.announced) {
				console.log(`${paint("pink", "local")}   ${startup.localUrl}`);
			}
		}
		return;
	}

	if (line.includes("Network")) {
		const match = line.match(/https?:\/\/[^\s)]+/);
		if (match) {
			startup.networkUrl = match[0];
			if (startup.announced) {
				console.log(`${paint("blue", "network")} ${startup.networkUrl}`);
			}
		} else if (startup.announced) {
			console.log(`${paint("blue", "network")} use --host to expose`);
		}
		return;
	}

	if (line.includes("ready in")) {
		const ms = line.match(/ready in\s+([^\s]+)/i);
		startup.readyMs = ms ? ms[1] : line;
		printStartupSummary();
		return;
	}

	if (line.includes("page reload") || line.includes("hmr update")) {
		console.log(`${paint("blue", "dev")} ${line}`);
		return;
	}

	if (line.includes("[WARN]")) {
		console.log(`${paint("pink", "warn")} ${line.replace(/^\[WARN\]\s*/, "")}`);
		return;
	}

	if (source === "stderr" || line.toLowerCase().includes("error")) {
		console.log(`${paint("pink", "error")} ${line}`);
		return;
	}

	if (
		line.includes("[vite] connected") ||
		line.includes("[content]") ||
		line.includes("[types]") ||
		line.includes("Collecting build info") ||
		line.includes("Building") ||
		line.includes("Re-optimizing dependencies") ||
		line.includes("watching for file changes")
	) {
		return;
	}

	console.log(`${paint("blue", "astro")} ${line}`);
}

const out = createInterface({ input: child.stdout });
const err = createInterface({ input: child.stderr });
out.on("line", (line) => handleLine(line, "stdout"));
err.on("line", (line) => handleLine(line, "stderr"));

const forwardSignal = (signal) => {
	if (!child.killed) child.kill(signal);
};

process.on("SIGINT", () => forwardSignal("SIGINT"));
process.on("SIGTERM", () => forwardSignal("SIGTERM"));

child.on("close", (code) => {
	if (code === 0 || code === null) {
		console.log(`\n${paint("green", "dev server stopped")}`);
		process.exit(0);
	}

	console.log(`\n${paint("pink", `dev server exited with code ${code}`)}`);
	process.exit(code);
});
