import { CONTEXT_WINDOW_EXCEEDED_CODE, EMPTY_RESPONSE_CODE, LlmAdapter, LlmError, QUOTA_EXCEEDED_CODE, RETRY_CODE_CHOICES, ReasoningEffortId, attributionHeaders, contentHasImage, isContextWindowExceededError, isQuotaExceededError, isTokenDelta, offloadedImageText, projectOffloadedImages, requestImageHandleText, resolveImageAttachmentAccess, resolveRetryPolicy } from "@deepseek-ai/dsh-llm";
import { createHash, randomUUID } from "node:crypto";
import { createReadStream, readFileSync, statSync } from "node:fs";
import { mkdir, rename, rm, stat, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { MAX_TIMER_DELAY_MS, deadline, idleWatchdog, timeoutOf } from "@deepseek-ai/dsh-timeout";
import { Dispatcher1Wrapper, ProxyAgent, Socks5ProxyAgent, WebSocket, buildConnector, getGlobalDispatcher, ping } from "undici";
import { setTimeout as setTimeout$1 } from "node:timers/promises";
import { Readable, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createGunzip } from "node:zlib";
import { AI, AIError, Media, Message, WebSocket as WebSocket$1, tool } from "@opencode/ai";
import z from "@deepseek-ai/schemastery";
import { extractTextContent, uniqueRequestImageRefs } from "@deepseek-ai/dsh-llm/message";
import { brandString } from "@deepseek-ai/dsh-brand";
import { Worker } from "node:worker_threads";
import { __name, fits, imageTarget } from "./image-policy-ef6fda46.js";
import { subscribe } from "node:diagnostics_channel";
import { ReadableStream } from "node:stream/web";
import { model } from "@opencode/ai/providers/openai-compatible";
import { model as model$1 } from "@opencode/ai/providers/openai/responses";
import { model as model$2 } from "@opencode/ai/providers/anthropic";
import { model as model$3 } from "@opencode/ai/providers/google";
import { model as model$4 } from "@opencode/ai/providers/google/interactions";
import { model as model$5 } from "@opencode/ai/providers/openai-compatible/responses";
import { RemoteError, TypertRemoteService, remoteErrorOf } from "@deepseek-ai/dsh-typert-protocol";
import { credentialRef, normalizeApiKey, resolveCredentialRef } from "@deepseek-ai/dsh-credentials";
import { launchEnvironmentOf } from "@deepseek-ai/dsh-launch-environment";
__name(object$2, "object");
__name(object$1, "object");
__name(record$1, "record");
// src/shared/pricing.ts
function validReleaseDate(value) {
	return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}
function object$2(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("invalid pricing object");
	return value;
}
function rate(value) {
	if (typeof value !== "number" || !Number.isFinite(value) || value < 0) throw new Error("invalid price");
	return value;
}
const TTL_SECONDS = {
	s: 1,
	m: 60,
	h: 3600,
	d: 86400
};
function ttlSeconds(key) {
	const match = /^(\d+)([smhd])$/.exec(key);
	if (!match) throw new Error("invalid cache write TTL");
	const count = Number(match[1]);
	if (!Number.isSafeInteger(count) || count <= 0) throw new Error("invalid cache write TTL");
	return count * TTL_SECONDS[match[2]];
}
function cacheWriteRate(value) {
	if (typeof value === "number") {
		const flat = rate(value);
		return {
			rate: flat,
			allZero: flat === 0
		};
	}
	const map = object$2(value);
	const entries = Object.entries(map);
	if (entries.length === 0) throw new Error("empty cache write map");
	let shortestSeconds = Number.POSITIVE_INFINITY;
	let shortestRate = 0;
	let allZero = true;
	for (const [ttl, raw] of entries) {
		const seconds = ttlSeconds(ttl);
		const price = rate(raw);
		if (price !== 0) allZero = false;
		if (seconds < shortestSeconds) {
			shortestSeconds = seconds;
			shortestRate = price;
		}
	}
	return {
		rate: shortestRate,
		allZero
	};
}
const DAYS = [
	"sun",
	"mon",
	"tue",
	"wed",
	"thu",
	"fri",
	"sat"
];
const OPERATORS = [
	"in",
	"eq",
	"gt",
	"gte",
	"lt",
	"lte"
];
function condition(value, depth = 0) {
	if (depth > 16) throw new Error("pricing condition is too deep");
	const row = object$2(value);
	if (Object.keys(row).length === 0) throw new Error("empty pricing condition");
	for (const [key, raw] of Object.entries(row)) {
		if (key === "all" || key === "any") {
			if (!Array.isArray(raw) || raw.length === 0 || raw.length > 64) throw new Error("invalid pricing condition list");
			raw.forEach((item) => condition(item, depth + 1));
			continue;
		}
		if (![
			"utc_days",
			"utc_hours",
			"date"
		].includes(key)) throw new Error("unknown pricing condition");
		const values = object$2(raw);
		if (Object.keys(values).length === 0) throw new Error("empty pricing comparison");
		const valid = (v) => typeof v === "string" && (key === "utc_days" ? DAYS.includes(v) : key === "utc_hours" ? /^(?:[01]\d|2[0-3]):[0-5]\d$|^24:00$/.test(v) : validReleaseDate(v));
		for (const [op, arg] of Object.entries(values)) if (!OPERATORS.includes(op) || key === "utc_days" && !["in", "eq"].includes(op) || (op === "in" ? !Array.isArray(arg) || arg.length === 0 || !arg.every(valid) : !valid(arg))) throw new Error("invalid pricing comparison");
	}
	return row;
}
function parsePricingMultipliers(value) {
	if (!Array.isArray(value)) throw new Error("invalid multipliers");
	return value.map((item) => {
		const row = object$2(item);
		return {
			when: condition(row.when),
			factor: rate(row.factor)
		};
	});
}
function compareValue(actual, comparison) {
	if (comparison.in !== void 0 && !comparison.in.includes(actual)) return false;
	if (comparison.eq !== void 0 && actual !== comparison.eq) return false;
	if (comparison.gt !== void 0 && !(actual > comparison.gt)) return false;
	if (comparison.gte !== void 0 && !(actual >= comparison.gte)) return false;
	if (comparison.lt !== void 0 && !(actual < comparison.lt)) return false;
	if (comparison.lte !== void 0 && !(actual <= comparison.lte)) return false;
	return true;
}
function matchesCondition(node, utcDay, utcHour, utcDate) {
	if (node.all !== void 0 && !node.all.every((child) => matchesCondition(child, utcDay, utcHour, utcDate))) return false;
	if (node.any !== void 0 && !node.any.some((child) => matchesCondition(child, utcDay, utcHour, utcDate))) return false;
	if (node.utc_days !== void 0 && !compareValue(utcDay, node.utc_days)) return false;
	if (node.utc_hours !== void 0 && !compareValue(utcHour, node.utc_hours)) return false;
	if (node.date !== void 0 && !compareValue(utcDate, node.date)) return false;
	return true;
}
function isRecurringMultiplierCondition(node) {
	if (node.utc_days !== void 0 || node.utc_hours !== void 0) return true;
	if (node.all?.some(isRecurringMultiplierCondition)) return true;
	if (node.any?.some(isRecurringMultiplierCondition)) return true;
	return false;
}
function collectDateBoundaries(node, dates) {
	if (node.date !== void 0) {
		for (const key of [
			"eq",
			"gte",
			"lt"
		]) {
			const value = node.date[key];
			if (value !== void 0) dates.add(value);
		}
		for (const key of ["gt", "lte"]) {
			const value = node.date[key];
			if (value !== void 0) dates.add(addUtcDays(value, 1));
		}
		if (node.date.eq !== void 0) dates.add(addUtcDays(node.date.eq, 1));
		for (const value of node.date.in ?? []) {
			dates.add(value);
			dates.add(addUtcDays(value, 1));
		}
	}
	node.all?.forEach((child) => collectDateBoundaries(child, dates));
	node.any?.forEach((child) => collectDateBoundaries(child, dates));
}
function addUtcDays(isoDate, days) {
	const ms = Date.parse(`${isoDate}T00:00:00Z`);
	if (!Number.isFinite(ms)) return isoDate;
	return new Date(ms + days * 864e5).toISOString().slice(0, 10);
}
function utcClockParts(nowMs) {
	const now = new Date(nowMs);
	return {
		utcDay: DAYS[now.getUTCDay()],
		utcHour: `${String(now.getUTCHours()).padStart(2, "0")}:${String(now.getUTCMinutes()).padStart(2, "0")}`,
		utcDate: now.toISOString().slice(0, 10)
	};
}
function matchesDateConstraint(node, utcDate) {
	if (node.all !== void 0 && !node.all.every((child) => matchesDateConstraint(child, utcDate))) return false;
	if (node.any !== void 0 && !node.any.some((child) => matchesDateConstraint(child, utcDate))) return false;
	if (node.date !== void 0 && !compareValue(utcDate, node.date)) return false;
	return true;
}
function hasDateConstraint(node) {
	if (node.date !== void 0) return true;
	if (node.all?.some(hasDateConstraint)) return true;
	if (node.any?.some(hasDateConstraint)) return true;
	return false;
}
function dateFactorsAt(datedRules, utcDay, utcHour, utcDate) {
	let factor = 1;
	for (const rule of datedRules) if (matchesCondition(rule.when, utcDay, utcHour, utcDate)) factor *= rule.factor;
	return factor;
}
function findUpcomingDateChange(multipliers, utcDate) {
	const datedRules = multipliers.filter((rule) => hasDateConstraint(rule.when));
	if (datedRules.length === 0) return void 0;
	const minutes = /* @__PURE__ */ new Set([0]);
	const boundaryDates = /* @__PURE__ */ new Set();
	const flags = {
		hasDays: false,
		hasHours: false
	};
	for (const rule of datedRules) collectRuleBoundaries(rule.when, minutes, boundaryDates, flags);
	const futureBoundaries = [...boundaryDates].filter((date) => date > utcDate);
	if (futureBoundaries.length === 0) return void 0;
	const candidateDates = /* @__PURE__ */ new Set();
	for (const date of futureBoundaries) {
		if (!flags.hasDays) {
			candidateDates.add(date);
			continue;
		}
		for (let offsetDay = 0; offsetDay < 7; offsetDay++) candidateDates.add(addUtcDays(date, offsetDay));
	}
	const slotHours = [...minutes].filter((minute) => minute >= 0 && minute < 1440).sort((a, b) => a - b).map((minute) => `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`);
	for (const date of [...candidateDates].sort()) {
		const dateMs = Date.parse(`${date}T00:00:00Z`);
		if (!Number.isFinite(dateMs)) continue;
		const candidateDay = DAYS[new Date(dateMs).getUTCDay()];
		let changedFactor;
		for (const slotHour of slotHours) {
			const baseline = dateFactorsAt(datedRules, candidateDay, slotHour, utcDate);
			const next = dateFactorsAt(datedRules, candidateDay, slotHour, date);
			if (next !== baseline && (changedFactor === void 0 || next > changedFactor)) changedFactor = next;
		}
		if (changedFactor !== void 0) return {
			date,
			factor: changedFactor
		};
	}
}
function evaluateMultiplierBreakdown(multipliers, nowMs = Date.now()) {
	if (!multipliers || multipliers.length === 0 || !Number.isFinite(nowMs)) return {
		total: 1,
		recurring: 1,
		dated: 1
	};
	const { utcDay, utcHour, utcDate } = utcClockParts(nowMs);
	let recurring = 1;
	let dated = 1;
	let maxRecurringPeak;
	for (const rule of multipliers) {
		const isRecurring = isRecurringMultiplierCondition(rule.when);
		const matched = matchesCondition(rule.when, utcDay, utcHour, utcDate);
		if (isRecurring) {
			if (matchesDateConstraint(rule.when, utcDate) && rule.factor > 1 && (maxRecurringPeak === void 0 || rule.factor > maxRecurringPeak)) maxRecurringPeak = rule.factor;
			if (matched) recurring *= rule.factor;
		} else if (matched) dated *= rule.factor;
	}
	const upcomingDateChange = findUpcomingDateChange(multipliers, utcDate);
	return {
		total: recurring * dated,
		recurring,
		dated,
		...maxRecurringPeak === void 0 ? {} : { maxRecurringPeak },
		...upcomingDateChange === void 0 ? {} : { upcomingDateChange }
	};
}
function collectBoundaryMinutes(comparison, minutes) {
	const pushClock = (clock, plusOne) => {
		const [hRaw, mRaw] = clock.split(":");
		const total = Number(hRaw) * 60 + Number(mRaw) + (plusOne ? 1 : 0);
		if (Number.isFinite(total)) minutes.add(Math.min(total, 1440));
	};
	if (comparison.gte !== void 0) pushClock(comparison.gte, false);
	if (comparison.lt !== void 0) pushClock(comparison.lt, false);
	if (comparison.gt !== void 0) pushClock(comparison.gt, true);
	if (comparison.lte !== void 0) pushClock(comparison.lte, true);
	if (comparison.eq !== void 0) {
		pushClock(comparison.eq, false);
		pushClock(comparison.eq, true);
	}
	for (const clock of comparison.in ?? []) {
		pushClock(clock, false);
		pushClock(clock, true);
	}
}
function collectRuleBoundaries(node, minutes, dates, flags) {
	if (node.utc_days !== void 0) flags.hasDays = true;
	if (node.utc_hours !== void 0) {
		flags.hasHours = true;
		collectBoundaryMinutes(node.utc_hours, minutes);
	}
	if (node.date !== void 0) collectDateBoundaries({ date: node.date }, dates);
	node.all?.forEach((child) => collectRuleBoundaries(child, minutes, dates, flags));
	node.any?.forEach((child) => collectRuleBoundaries(child, minutes, dates, flags));
}
function scheduleFactorsAt(schedule, ms) {
	const { utcDay, utcHour, utcDate } = utcClockParts(ms);
	let recurring = 1;
	let dated = 1;
	for (const rule of schedule) {
		if (!matchesCondition(rule.when, utcDay, utcHour, utcDate)) continue;
		if (isRecurringMultiplierCondition(rule.when)) recurring *= rule.factor;
		else dated *= rule.factor;
	}
	return {
		recurring,
		dated
	};
}
function scheduleTransitionMs(schedule, nowMs, dayStartMs, limitMs) {
	if (schedule.length === 0) return void 0;
	const minutes = /* @__PURE__ */ new Set();
	const dates = /* @__PURE__ */ new Set();
	const flags = {
		hasDays: false,
		hasHours: false
	};
	for (const rule of schedule) collectRuleBoundaries(rule.when, minutes, dates, flags);
	if (minutes.size === 0 && dates.size === 0 && !flags.hasDays) return void 0;
	minutes.add(0);
	const candidates = /* @__PURE__ */ new Set();
	const addWindow = (anchorMs) => {
		const days = flags.hasDays ? 7 : flags.hasHours ? 1 : 0;
		for (let offsetDay = 0; offsetDay <= days; offsetDay++) {
			const base = anchorMs + offsetDay * 864e5;
			for (const minute of minutes) {
				const ts = base + minute * 6e4;
				if (Number.isFinite(ts) && ts > nowMs && (limitMs === void 0 || ts < limitMs)) candidates.add(ts);
			}
		}
	};
	addWindow(dayStartMs);
	for (const date of dates) {
		const ts = Date.parse(`${date}T00:00:00Z`);
		if (Number.isFinite(ts) && ts >= dayStartMs) addWindow(ts);
	}
	if (candidates.size === 0) return void 0;
	for (const ts of [...candidates].sort((a, b) => a - b)) {
		const before = scheduleFactorsAt(schedule, ts - 1);
		const after = scheduleFactorsAt(schedule, ts);
		if (before.recurring !== after.recurring || before.dated !== after.dated) return ts;
	}
}
function nextCatalogMultiplierTransitionMs(schedules, nowMs = Date.now()) {
	if (!Number.isFinite(nowMs)) return void 0;
	const now = new Date(nowMs);
	const dayStartMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
	const seen = /* @__PURE__ */ new Set();
	let earliest;
	for (const schedule of schedules) {
		if (!schedule || seen.has(schedule)) continue;
		seen.add(schedule);
		const next = scheduleTransitionMs(schedule, nowMs, dayStartMs, earliest);
		if (next !== void 0 && (earliest === void 0 || next < earliest)) earliest = next;
	}
	return earliest;
}
function readModelCost(value) {
	try {
		const raw = object$2(value);
		const text = object$2(raw.text);
		const input = object$2(text.input);
		const output = object$2(text.output);
		let hasNonZeroWrite = false;
		const cache = (raw) => {
			if (raw === void 0) return {};
			const row = object$2(raw);
			const write = row.write === void 0 ? void 0 : cacheWriteRate(row.write);
			if (write && !write.allZero) hasNonZeroWrite = true;
			return {
				...row.read === void 0 ? {} : { cacheRead: rate(row.read) },
				...write === void 0 ? {} : { cacheWrite: write.rate }
			};
		};
		const cost = {
			input: rate(input.price),
			output: rate(output.price),
			cacheRead: 0,
			cacheWrite: 0,
			...cache(input.cache)
		};
		if (output.cache !== void 0) throw new Error("invalid output cache");
		const overrides = (raw, side) => {
			if (raw === void 0) return [];
			if (!Array.isArray(raw)) throw new Error("invalid context overrides");
			return raw.map((value) => {
				const row = object$2(value);
				const when = object$2(row.when);
				const context = object$2(when.context);
				const keys = Object.keys(context);
				if (Object.keys(when).length !== 1 || keys.length !== 1 || !["gt", "gte"].includes(keys[0])) throw new Error("invalid context threshold");
				const op = keys[0];
				const rawThreshold = context[op];
				if (typeof rawThreshold !== "number" || !Number.isSafeInteger(rawThreshold) || rawThreshold < 0) throw new Error("invalid context threshold");
				const threshold = rawThreshold - (op === "gte" ? 1 : 0);
				if (threshold < 0) throw new Error("invalid context threshold");
				if (side === "output" && row.cache !== void 0) throw new Error("invalid output cache");
				if (row.price === void 0 && row.cache === void 0) throw new Error("empty context tariff");
				return {
					threshold,
					rates: {
						...row.price === void 0 ? {} : { [side]: rate(row.price) },
						...cache(row.cache)
					}
				};
			});
		};
		const patches = [...overrides(input.overrides, "input"), ...overrides(output.overrides, "output")].sort((a, b) => a.threshold - b.threshold);
		let current = { ...cost };
		for (const patch of patches) {
			current = {
				...current,
				...patch.rates
			};
			const tier = {
				...current,
				inputTokensAbove: patch.threshold
			};
			cost.tiers ??= [];
			if (cost.tiers.at(-1)?.inputTokensAbove === patch.threshold) cost.tiers[cost.tiers.length - 1] = tier;
			else cost.tiers.push(tier);
		}
		const multipliers = raw.multipliers === void 0 ? void 0 : parsePricingMultipliers(raw.multipliers);
		return {
			cost,
			...multipliers === void 0 ? {} : { multipliers },
			free: !hasNonZeroWrite && isFreePrice(cost)
		};
	} catch {
		return;
	}
}
function parseGoMonthlyUsage(value) {
	return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : void 0;
}
function formatQuotaMultiplier(value) {
	if (!Number.isFinite(value) || value < 0) return "";
	if (value === 0) return "0×";
	if (value < .01) return "<0.01×";
	if (value < 9.995) return `${value.toFixed(2)}×`;
	if (value < 99.95) return `${value.toFixed(1)}×`;
	return `${Math.round(value)}×`;
}
function isFreePrice(price) {
	if (price === void 0) return false;
	return [price, ...price.tiers ?? []].every((rates) => rates.input === 0 && rates.output === 0 && rates.cacheRead === 0 && rates.cacheWrite === 0);
}
const WEIGHTS = {
	input: 1e3,
	cacheRead: 44e3,
	output: 450
};
const REFERENCE_SHARE = 2e-5;
function modelPriceMultiplier(model, nowMs = Date.now()) {
	const { price } = model;
	if (isFreePrice(price)) return { kind: "free" };
	const goMonthlyUsage = parseGoMonthlyUsage(model.goMonthlyUsage);
	if (!price || goMonthlyUsage === void 0) return void 0;
	const context = WEIGHTS.input + WEIGHTS.cacheRead;
	let rates = price;
	for (const tier of price.tiers ?? []) if (context > tier.inputTokensAbove) rates = tier;
	const weighted = WEIGHTS.input * rates.input + WEIGHTS.cacheRead * (rates.cacheRead || rates.input) + WEIGHTS.output * rates.output;
	if (!Number.isFinite(weighted) || weighted <= 0) return void 0;
	const { dated, recurring, maxRecurringPeak: peakFactor, upcomingDateChange } = evaluateMultiplierBreakdown(model.pricingMultipliers, nowMs);
	const unadjusted = weighted / (1e6 * goMonthlyUsage * REFERENCE_SHARE);
	const base = unadjusted * dated;
	return {
		kind: "go",
		multiplier: base * recurring,
		base,
		unadjusted,
		isPeak: recurring > 1,
		peakFactor,
		upcomingDateChange
	};
}
const FREE_BADGE_TEXT = {
	en: "Free",
	zh: "免费"
};
function resolveModelCatalogBadge({ model, nowMs }) {
	const price = modelPriceMultiplier(model, nowMs);
	if (!price) return void 0;
	if (price.kind === "free") return {
		text: FREE_BADGE_TEXT,
		tone: "success"
	};
	const value = formatQuotaMultiplier(price.multiplier);
	return value ? {
		text: value,
		tone: price.isPeak ? "warning" : "neutral"
	} : void 0;
}
const ACCOUNT_REF_PREFIX = "DSH_OPENCODE_GO_ACCOUNT_";
const DEFAULT_ACCOUNT_REF = "OPENCODE_API_KEY";
const ACCOUNT_REF_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
const LEGAL_API_KEY = /^[\x21-\x7E]+$/;
function ownsAccountCredential(account) {
	return /^[a-f0-9]{32}$/.test(account.id) && account.apiKeyEnv === "DSH_OPENCODE_GO_ACCOUNT_" + account.id.toUpperCase();
}
function accountModeOf(settings) {
	return settings.accountMode ?? (settings.accounts?.length ? "smart" : "single");
}
function visibleAccounts(settings) {
	const accounts = accountsOf(settings);
	return accountModeOf(settings) === "single" ? accounts.map((account) => account.enabled === false ? {
		...account,
		enabled: true
	} : account) : accounts;
}
function enabledAccounts(settings) {
	if (accountModeOf(settings) === "single") return visibleAccounts(settings).filter((account) => account.id === settings.singleAccountId);
	return accountsOf(settings).filter((account) => account.enabled !== false);
}
function previewRefOf(settings) {
	if (accountModeOf(settings) === "single" && settings.accounts?.length) return enabledAccounts(settings)[0]?.apiKeyEnv ?? "";
	const ref = accountRefOf(settings);
	const enabled = enabledAccounts(settings);
	return enabled.some((account) => account.apiKeyEnv === ref) ? ref : enabled[0]?.apiKeyEnv ?? ref;
}
function accountRefOf(settings) {
	const ref = settings.apiKeyEnv || "OPENCODE_API_KEY";
	const accounts = settings.accounts;
	return accounts?.length && !accounts.some((account) => account.apiKeyEnv === ref) ? accounts[0].apiKeyEnv : ref;
}
function accountsOf(settings) {
	return settings.accounts ?? [];
}
function assertAccounts(accounts) {
	if (!Array.isArray(accounts) || accounts.length > 20) throw new Error(`OpenCode Go supports at most 20 accounts`);
	const ids = /* @__PURE__ */ new Set();
	const refs = /* @__PURE__ */ new Set();
	for (const account of accounts) {
		if (!account || typeof account.id !== "string" || !account.id || account.id.length > 128 || typeof account.name !== "string" || !account.name.trim() || account.name.length > 80 || typeof account.apiKeyEnv !== "string" || !ACCOUNT_REF_PATTERN.test(account.apiKeyEnv) || account.enabled !== void 0 && typeof account.enabled !== "boolean" || ids.has(account.id) || refs.has(account.apiKeyEnv)) throw new Error("Invalid or duplicate OpenCode Go account");
		ids.add(account.id);
		refs.add(account.apiKeyEnv);
	}
}
function parseAccountSwitch(value) {
	const notice = value;
	if (!notice || typeof notice.fromRef !== "string" || typeof notice.toRef !== "string" || !ACCOUNT_REF_PATTERN.test(notice.fromRef) || !ACCOUNT_REF_PATTERN.test(notice.toRef) || notice.reason !== "quota" && notice.reason !== "rate-limit" && notice.reason !== "credential" || typeof notice.at !== "number" || !Number.isSafeInteger(notice.at) || notice.at < 0 || notice.at > 864e13) throw new Error("Invalid account switch notice");
	return {
		fromRef: notice.fromRef,
		toRef: notice.toRef,
		reason: notice.reason,
		at: notice.at
	};
}
const parseRef = (value) => {
	if (typeof value !== "string" || !ACCOUNT_REF_PATTERN.test(value)) throw new Error("Invalid account reference");
	return value;
};
function parseAccountCommand(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid account command");
	const row = value;
	const fields = {
		"set-account-mode": ["kind", "mode"],
		"select-single-account": ["kind", "ref"],
		add: [
			"kind",
			"id",
			"name",
			"key"
		],
		remove: ["kind", "ref"],
		"set-account-enabled": [
			"kind",
			"ref",
			"value"
		],
		rename: [
			"kind",
			"ref",
			"name"
		],
		"replace-key": [
			"kind",
			"ref",
			"key"
		]
	};
	if (typeof row.kind !== "string" || !Object.hasOwn(fields, row.kind) || Object.keys(row).some((key) => !fields[row.kind].includes(key)) || fields[row.kind].some((key) => !Object.hasOwn(row, key))) throw new Error("Invalid account command");
	if ("mode" in row && row.mode !== "single" && row.mode !== "smart") throw new Error("Invalid account mode");
	if ("ref" in row && (typeof row.ref !== "string" || !ACCOUNT_REF_PATTERN.test(row.ref))) throw new Error("Invalid account reference");
	if ("name" in row && (typeof row.name !== "string" || !row.name.trim() || row.name.trim().length > 80)) throw new Error("Invalid account name");
	if ("key" in row) {
		if (typeof row.key !== "string" || !row.key.trim()) throw new Error("Missing account credential");
		if (!LEGAL_API_KEY.test(row.key.trim())) throw new Error("Invalid account credential");
	}
	if (row.kind === "add" && (typeof row.id !== "string" || !/^[a-f0-9]{32}$/.test(row.id))) throw new Error("Invalid account operation ID");
	if (fields[row.kind].includes("value") && typeof row.value !== "boolean") throw new Error("Invalid account enabled flag");
	return { ...row };
}
function parseWriteResult(value) {
	if (value !== "applied" && value !== "rejected" && value !== "unknown") throw new Error("Invalid account command result");
	return value;
}
function parseAccountPoolStatus(value) {
	if (!value || typeof value !== "object") throw new Error("Invalid account pool status");
	const { accounts, eligibleRefs, configuredCount, ready, coolingRefs, loads } = value;
	if (!Array.isArray(accounts) || accounts.length > 20 || !Array.isArray(eligibleRefs) || eligibleRefs.length > 20 || typeof configuredCount !== "number" || !Number.isInteger(configuredCount) || configuredCount < 0 || configuredCount > accounts.length || typeof ready !== "boolean" || coolingRefs !== void 0 && (!Array.isArray(coolingRefs) || coolingRefs.length > eligibleRefs.length)) throw new Error("Invalid account pool status");
	if (loads !== void 0 && (!Array.isArray(loads) || loads.length !== accounts.length)) throw new Error("Invalid account loads");
	const eligible = eligibleRefs.map(parseRef);
	const cooling = coolingRefs?.map(parseRef);
	if (cooling?.some((ref) => !eligible.includes(ref)) || cooling && new Set(cooling).size !== cooling.length) throw new Error("Invalid account pool cooldown");
	return {
		accounts: accounts.map((row) => {
			if (!row || typeof row !== "object") throw new Error("Invalid account pool account");
			const { ref, state, duplicateOf } = row;
			if (state !== "configured" && state !== "unavailable" && state !== "unknown") throw new Error("Invalid credential state");
			return {
				ref: parseRef(ref),
				state,
				...duplicateOf === void 0 ? {} : { duplicateOf: parseRef(duplicateOf) }
			};
		}),
		eligibleRefs: eligible,
		configuredCount,
		ready,
		...loads === void 0 ? {} : { loads: loads.map((row) => {
			const { inFlight, sessions, cooldown } = row ?? {};
			if (![inFlight, sessions].every((n) => Number.isSafeInteger(n) && n >= 0) || cooldown !== void 0 && (!Number.isSafeInteger(cooldown?.until) || cooldown.until < 0 || ![
				"quota",
				"credential",
				"rate-limit"
			].includes(cooldown.reason))) throw new Error("Invalid account load");
			return {
				inFlight,
				sessions,
				...cooldown && { cooldown: {
					until: cooldown.until,
					reason: cooldown.reason
				} }
			};
		}) },
		...cooling === void 0 ? {} : { coolingRefs: cooling }
	};
}
function parseSessionId(value) {
	if (typeof value !== "string" || value.length === 0 || value.length > 512) throw new Error("Invalid session ID");
	return value;
}
function parseSessionAccount(value) {
	if (value === null || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid session account");
	const { ref, notice, paused } = value;
	if (paused === true && ref === "" && notice === void 0) return {
		ref,
		paused
	};
	if (paused !== void 0) throw new Error("Invalid paused session");
	return {
		ref: parseRef(ref),
		...notice === void 0 ? {} : { notice: parseAccountSwitch(notice) }
	};
}
// src/shared/models.ts
const PRICE_RATES = [
	"input",
	"output",
	"cacheRead",
	"cacheWrite"
];
function priceRate(value) {
	return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : void 0;
}
function parseGoModelPrice(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) return void 0;
	const row = value;
	const rates = PRICE_RATES.map((key) => priceRate(row[key]));
	if (rates.some((rate) => rate === void 0)) return void 0;
	const price = {
		input: rates[0],
		output: rates[1],
		cacheRead: rates[2],
		cacheWrite: rates[3]
	};
	if (row.multipliers === true) price.multipliers = true;
	if (Array.isArray(row.tiers) && row.tiers.length > 0) {
		const tiers = [];
		for (const entry of row.tiers) {
			if (!entry || typeof entry !== "object" || Array.isArray(entry)) return price;
			const tier = entry;
			const tierRates = PRICE_RATES.map((key) => priceRate(tier[key]));
			const threshold = tier.inputTokensAbove;
			if (tierRates.some((rate) => rate === void 0) || typeof threshold !== "number" || !Number.isSafeInteger(threshold) || threshold < 0) return price;
			tiers.push({
				inputTokensAbove: threshold,
				input: tierRates[0],
				output: tierRates[1],
				cacheRead: tierRates[2],
				cacheWrite: tierRates[3]
			});
		}
		price.tiers = tiers;
	}
	return price;
}
const INPUT_MODALITIES = [
	"text",
	"image",
	"audio",
	"video",
	"pdf"
];
function normalizeInputModalities(value) {
	if (!Array.isArray(value)) return void 0;
	const declared = new Set(value.filter((item) => typeof item === "string").map((item) => item.trim().toLowerCase().split(";")[0]).map((item) => item.startsWith("image/") ? "image" : item.startsWith("audio/") ? "audio" : item.startsWith("video/") ? "video" : item === "application/pdf" ? "pdf" : item.startsWith("text/") ? "text" : item));
	const ordered = INPUT_MODALITIES.filter((modality) => declared.has(modality));
	return ordered.length === 0 ? void 0 : ordered;
}
function modelDefaultEffortOf(model, settings) {
	const map = settings?.modelDefaultEffort;
	if (!map || !Object.hasOwn(map, model.id)) return void 0;
	const raw = map[model.id];
	if (typeof raw !== "string") return void 0;
	const effort = raw.trim();
	if (!effort) return void 0;
	return model.efforts?.includes(effort) ? effort : void 0;
}
function isModelEnabled(model, settings = {}) {
	if (model.configurationMissing) return false;
	const { modelVisibility, autoEnableNewModels, knownModelIds, deferredModelIds } = settings;
	if (modelVisibility && Object.hasOwn(modelVisibility, model.id)) {
		const enabled = modelVisibility[model.id];
		if (typeof enabled === "boolean") return enabled;
	}
	if (model.deprecated || deferredModelIds?.includes(model.id)) return false;
	return autoEnableNewModels !== false || knownModelIds?.includes(model.id) === true;
}
function ownEntry(record, key) {
	if (record === void 0 || !Object.hasOwn(record, key)) return void 0;
	return record[key];
}
/** Per-model effective context: an override can tighten the catalog window, never exceed it. */
function effectiveContextWindow(catalogContextWindow, override) {
	if (override === void 0) return catalogContextWindow;
	if (catalogContextWindow === void 0) return override;
	return Math.min(catalogContextWindow, override);
}
function autoEnableModelOps(models, settings, autoEnable) {
	const ops = [{
		op: "set",
		path: ["autoEnableNewModels"],
		value: autoEnable
	}];
	if (autoEnable === (settings.autoEnableNewModels !== false)) return ops;
	if (!autoEnable) {
		ops.push({
			op: "set",
			path: ["knownModelIds"],
			value: models.filter((model) => isModelEnabled(model, settings)).map((model) => model.id)
		});
		return ops;
	}
	const known = new Set(settings.knownModelIds);
	const deferred = new Set(settings.deferredModelIds);
	const previousSize = deferred.size;
	for (const model of models) if (!model.configurationMissing && !model.deprecated && !known.has(model.id) && !Object.hasOwn(settings.modelVisibility ?? {}, model.id)) deferred.add(model.id);
	ops.push({
		op: "set",
		path: ["knownModelIds"],
		value: []
	});
	if (deferred.size !== previousSize) ops.push({
		op: "set",
		path: ["deferredModelIds"],
		value: [...deferred]
	});
	return ops;
}
function isNewModel(model, now = Date.now()) {
	if (model.deprecated || !validReleaseDate(model.releaseDate)) return false;
	const days = Math.floor(now / 864e5) - Date.parse(model.releaseDate) / 864e5;
	return days >= 0 && days < 7;
}
function sortModels(models, now = Date.now()) {
	const rank = (model) => model.deprecated ? 2 : isNewModel(model, now) ? 0 : 1;
	return [...models].sort((a, b) => rank(a) - rank(b) || (isNewModel(a, now) && isNewModel(b, now) ? b.releaseDate.localeCompare(a.releaseDate) : 0));
}
function parseGoModels(value) {
	if (!Array.isArray(value)) throw new Error("Invalid OpenCode Go model list");
	return value.map((entry) => {
		if (!entry || typeof entry !== "object") throw new Error("Invalid OpenCode Go model");
		const row = entry;
		if (typeof row.id !== "string" || !row.id) throw new Error("Missing OpenCode Go model id");
		const model = { id: row.id };
		if (typeof row.name === "string") model.name = row.name;
		for (const key of ["contextWindow", "maxTokens"]) if (typeof row[key] === "number" && Number.isSafeInteger(row[key]) && row[key] > 0) model[key] = row[key];
		if (typeof row.deprecated === "boolean") model.deprecated = row.deprecated;
		if (typeof row.configurationMissing === "boolean") model.configurationMissing = row.configurationMissing;
		if (validReleaseDate(row.releaseDate)) model.releaseDate = row.releaseDate;
		const modalities = normalizeInputModalities(row.inputModalities);
		if (modalities !== void 0) model.inputModalities = modalities;
		if (Array.isArray(row.efforts)) {
			const efforts = [...new Set(row.efforts.filter((item) => typeof item === "string").map((item) => item.trim()).filter((item) => item.length > 0))];
			if (efforts.length > 0) model.efforts = efforts;
		}
		const price = parseGoModelPrice(row.price);
		if (price !== void 0) model.price = price;
		const goMonthlyUsage = parseGoMonthlyUsage(row.goMonthlyUsage);
		if (goMonthlyUsage !== void 0) model.goMonthlyUsage = goMonthlyUsage;
		if (row.pricingMultipliers !== void 0) try {
			const parsed = parsePricingMultipliers(row.pricingMultipliers);
			if (parsed.length > 0) model.pricingMultipliers = parsed;
		} catch {}
		return model;
	});
}
function parseGoModelCatalog(value) {
	if (!value || typeof value !== "object") throw new Error("Invalid OpenCode Go model catalog");
	const catalog = value;
	if (typeof catalog.stale !== "boolean" || catalog.error !== void 0 && typeof catalog.error !== "string") throw new Error("Invalid OpenCode Go model catalog status");
	const { updatedAt, warning } = catalog;
	if (updatedAt !== void 0 && (typeof updatedAt !== "number" || !Number.isSafeInteger(updatedAt) || updatedAt < 0 || updatedAt > 864e13)) throw new Error("Invalid OpenCode Go catalog timestamp");
	if (warning !== void 0 && typeof warning !== "string") throw new Error("Invalid OpenCode Go catalog warning");
	return {
		models: parseGoModels(catalog.models),
		stale: catalog.stale,
		...catalog.error === void 0 ? {} : { error: catalog.error },
		...updatedAt === void 0 ? {} : { updatedAt },
		...warning === void 0 ? {} : { warning }
	};
}
function parseConnectionProbeInput(value) {
	if (value === void 0 || value === null) return {};
	if (typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid connection probe input");
	const row = value;
	const allowed = ["baseURL", "proxyURL"];
	if (Object.keys(row).some((key) => !allowed.includes(key))) throw new Error("Invalid connection probe input");
	const result = {};
	for (const key of ["baseURL", "proxyURL"]) if (row[key] !== void 0) {
		if (typeof row[key] !== "string" || row[key].length > 2048) throw new Error(`Invalid probe ${key}`);
		result[key] = row[key];
	}
	return result;
}
function parseProbeEndpointResult(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid probe endpoint result");
	const row = value;
	if (typeof row.ok !== "boolean" || typeof row.latencyMs !== "number" || !Number.isSafeInteger(row.latencyMs) || row.latencyMs < 0) throw new Error("Invalid probe endpoint result");
	if (row.url !== void 0 && (typeof row.url !== "string" || row.url.length > 2048)) throw new Error("Invalid probe url");
	if (row.status !== void 0 && (typeof row.status !== "number" || !Number.isSafeInteger(row.status) || row.status <= 0)) throw new Error("Invalid probe status");
	if (row.modelCount !== void 0 && (typeof row.modelCount !== "number" || !Number.isSafeInteger(row.modelCount) || row.modelCount < 0)) throw new Error("Invalid probe modelCount");
	if (row.error !== void 0 && (typeof row.error !== "string" || row.error.length > 1024)) throw new Error("Invalid probe error");
	return {
		ok: row.ok,
		latencyMs: row.latencyMs,
		...row.url === void 0 ? {} : { url: row.url },
		...row.status === void 0 ? {} : { status: row.status },
		...row.modelCount === void 0 ? {} : { modelCount: row.modelCount },
		...row.error === void 0 ? {} : { error: row.error }
	};
}
// src/shared/usage.ts
const USAGE_WINDOWS = [
	"rolling",
	"weekly",
	"monthly"
];
function parseGoUsage(value) {
	if (!value || typeof value !== "object") throw new Error("Invalid OpenCode Go usage response");
	const source = value;
	const result = {};
	if (source.source !== void 0) {
		if (typeof source.source !== "string" || source.source.length === 0 || source.source.length > 128) throw new Error("Invalid OpenCode Go usage source");
		result.source = source.source;
	}
	if (source.lastSwitch !== void 0) result.lastSwitch = parseAccountSwitch(source.lastSwitch);
	for (const key of USAGE_WINDOWS) {
		const row = source[key];
		if (!row || row.status !== "ok" && row.status !== "rate-limited" || typeof row.percent !== "number" || !Number.isFinite(row.percent) || row.percent < 0 || row.percent > 100 || typeof row.resetsAt !== "string" || !Number.isFinite(Date.parse(row.resetsAt))) throw new Error("Invalid OpenCode Go usage response");
		result[key] = {
			status: row.status,
			percent: row.percent,
			resetsAt: row.resetsAt
		};
	}
	return result;
}
// src/shared/session-usage.ts
const GAP_KINDS = /* @__PURE__ */ new Set([
	"unpriced-model",
	"missing-usage",
	"external-subagent",
	"session-unavailable",
	"session-corrupt",
	"truncated"
]);
const BRANCH_CATEGORIES = /* @__PURE__ */ new Set(["subagent", "team"]);
const BRANCH_MODES = /* @__PURE__ */ new Set([
	"one-shot",
	"continuable",
	"external",
	"unknown"
]);
const BRANCH_STATUSES = /* @__PURE__ */ new Set([
	"running",
	"inactive",
	"external",
	"missing"
]);
const TASK_STATUSES = /* @__PURE__ */ new Set([
	"pending",
	"in_progress",
	"completed"
]);
const MAX_REPORT_BRANCHES$1 = 64;
const MAX_REPORT_GAPS$1 = 32;
function sessionUsageInteger(value, field, max = 864e13) {
	if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0 || value > max) throw new Error("Invalid session usage " + field);
	return value;
}
function sessionUsageText(value, field, max) {
	if (typeof value !== "string" || value.length === 0 || value.length > max || /[\u0000-\u001f\u007f]/.test(value)) throw new Error("Invalid session usage " + field);
	return value;
}
function sessionUsageEnum(value, allowed, field) {
	if (typeof value !== "string" || !allowed.has(value)) throw new Error("Invalid session usage " + field);
	return value;
}
function parsePeakExtra(value, cost, field) {
	if (value === void 0) return void 0;
	const peak = sessionUsageInteger(value, field);
	if (cost === void 0 || peak > cost) throw new Error("Invalid session usage " + field);
	return peak;
}
function parseSessionUsageTotals(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid session usage totals");
	const row = value;
	return {
		requests: sessionUsageInteger(row.requests, "requests"),
		inputTokens: sessionUsageInteger(row.inputTokens, "inputTokens"),
		outputTokens: sessionUsageInteger(row.outputTokens, "outputTokens"),
		cacheReadTokens: sessionUsageInteger(row.cacheReadTokens, "cacheReadTokens"),
		cacheWriteTokens: sessionUsageInteger(row.cacheWriteTokens, "cacheWriteTokens"),
		reasoningTokens: sessionUsageInteger(row.reasoningTokens, "reasoningTokens"),
		tokens: sessionUsageInteger(row.tokens, "tokens")
	};
}
function parseSessionUsageBucket(value, field) {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid session usage " + field);
	const row = value;
	if (typeof row.costComplete !== "boolean") throw new Error("Invalid session usage " + field);
	const cost = row.costMicroCents === void 0 ? void 0 : sessionUsageInteger(row.costMicroCents, field + "Cost");
	const peak = parsePeakExtra(row.peakExtraMicroCents, cost, field + "PeakExtra");
	return {
		...parseSessionUsageTotals(row),
		...cost === void 0 ? {} : { costMicroCents: cost },
		...peak === void 0 ? {} : { peakExtraMicroCents: peak },
		costComplete: row.costComplete
	};
}
function parseSessionUsageBranch(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid session usage branch");
	const row = value;
	const name = row.name === void 0 ? void 0 : sessionUsageText(row.name, "branchName", 256);
	const label = row.label === void 0 ? void 0 : sessionUsageText(row.label, "branchLabel", 256);
	const taskStatus = row.taskStatus === void 0 ? void 0 : sessionUsageEnum(row.taskStatus, TASK_STATUSES, "taskStatus");
	const taskTitle = row.taskTitle === void 0 ? void 0 : sessionUsageText(row.taskTitle, "taskTitle", 256);
	return {
		sessionId: parseSessionUsageId(row.sessionId),
		...name === void 0 ? {} : { name },
		...label === void 0 ? {} : { label },
		mode: sessionUsageEnum(row.mode, BRANCH_MODES, "branchMode"),
		category: sessionUsageEnum(row.category, BRANCH_CATEGORIES, "branchCategory"),
		status: sessionUsageEnum(row.status, BRANCH_STATUSES, "branchStatus"),
		...taskStatus === void 0 ? {} : { taskStatus },
		...taskTitle === void 0 ? {} : { taskTitle },
		descendantCount: sessionUsageInteger(row.descendantCount, "descendantCount", Number.MAX_SAFE_INTEGER),
		own: parseSessionUsageBucket(row.own, "branchOwn"),
		subtree: parseSessionUsageBucket(row.subtree, "branchSubtree"),
		compaction: parseSessionUsageBucket(row.compaction, "branchCompaction")
	};
}
function parseSessionUsageGap(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid session usage gap");
	const row = value;
	const count = sessionUsageInteger(row.count, "gapCount", Number.MAX_SAFE_INTEGER);
	if (count < 1) throw new Error("Invalid session usage gapCount");
	const detail = row.detail === void 0 ? void 0 : sessionUsageText(row.detail, "gapDetail", 128);
	return {
		kind: sessionUsageEnum(row.kind, GAP_KINDS, "gapKind"),
		count,
		...detail === void 0 ? {} : { detail }
	};
}
function parseSessionUsageId(value) {
	return sessionUsageText(value, "sessionId", 512);
}
function parseSessionUsageReport(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid session usage report");
	const row = value;
	if (!Array.isArray(row.byModel) || row.byModel.length > 64 || !Array.isArray(row.byTurn) || row.byTurn.length > 100 || typeof row.costComplete !== "boolean") throw new Error("Invalid session usage report");
	const byModel = row.byModel.map((entry) => {
		if (!entry || typeof entry !== "object" || Array.isArray(entry)) throw new Error("Invalid session usage model");
		const model = entry;
		const cost = model.costMicroCents === void 0 ? void 0 : sessionUsageInteger(model.costMicroCents, "modelCost");
		const peak = parsePeakExtra(model.peakExtraMicroCents, cost, "modelPeakExtra");
		return {
			provider: sessionUsageText(model.provider, "provider", 128),
			model: sessionUsageText(model.model, "model", 512),
			...parseSessionUsageTotals(model),
			...cost === void 0 ? {} : { costMicroCents: cost },
			...peak === void 0 ? {} : { peakExtraMicroCents: peak }
		};
	});
	const byTurn = row.byTurn.map((entry) => {
		if (!entry || typeof entry !== "object" || Array.isArray(entry)) throw new Error("Invalid session usage turn");
		const turn = entry;
		return {
			turn: sessionUsageInteger(turn.turn, "turn", Number.MAX_SAFE_INTEGER),
			requests: sessionUsageInteger(turn.requests, "turnRequests"),
			tokens: sessionUsageInteger(turn.tokens, "turnTokens")
		};
	});
	const cost = row.costMicroCents === void 0 ? void 0 : sessionUsageInteger(row.costMicroCents, "cost");
	const peak = parsePeakExtra(row.peakExtraMicroCents, cost, "peakExtra");
	const startedAt = row.startedAt === void 0 ? void 0 : sessionUsageInteger(row.startedAt, "startedAt");
	if (startedAt !== void 0 && startedAt > 864e13) throw new Error("Invalid session usage startedAt");
	let main;
	if (row.main !== void 0) {
		if (!row.main || typeof row.main !== "object" || Array.isArray(row.main)) throw new Error("Invalid session usage main");
		const m = row.main;
		main = {
			assistant: parseSessionUsageBucket(m.assistant, "mainAssistant"),
			compaction: parseSessionUsageBucket(m.compaction, "mainCompaction"),
			total: parseSessionUsageBucket(m.total, "mainTotal")
		};
	}
	let task;
	if (row.task !== void 0) {
		if (!row.task || typeof row.task !== "object" || Array.isArray(row.task)) throw new Error("Invalid session usage task");
		const t = row.task;
		const sessions = sessionUsageInteger(t.sessions, "taskSessions", Number.MAX_SAFE_INTEGER);
		if (sessions < 1) throw new Error("Invalid session usage taskSessions");
		task = {
			total: parseSessionUsageBucket(t.total, "taskTotal"),
			compaction: parseSessionUsageBucket(t.compaction, "taskCompaction"),
			sessions,
			branchCount: sessionUsageInteger(t.branchCount, "taskBranchCount", Number.MAX_SAFE_INTEGER)
		};
	}
	let team;
	if (row.team !== void 0) {
		if (!row.team || typeof row.team !== "object" || Array.isArray(row.team)) throw new Error("Invalid session usage team");
		const tm = row.team;
		team = {
			members: sessionUsageInteger(tm.members, "teamMembers", Number.MAX_SAFE_INTEGER),
			sessions: sessionUsageInteger(tm.sessions, "teamSessions", Number.MAX_SAFE_INTEGER),
			total: parseSessionUsageBucket(tm.total, "teamTotal")
		};
	}
	let subagents;
	if (row.subagents !== void 0) {
		if (!row.subagents || typeof row.subagents !== "object" || Array.isArray(row.subagents)) throw new Error("Invalid session usage subagents");
		const sa = row.subagents;
		subagents = {
			branches: sessionUsageInteger(sa.branches, "subagentsBranches", Number.MAX_SAFE_INTEGER),
			sessions: sessionUsageInteger(sa.sessions, "subagentsSessions", Number.MAX_SAFE_INTEGER),
			total: parseSessionUsageBucket(sa.total, "subagentsTotal")
		};
	}
	let branches;
	if (row.branches !== void 0) {
		if (!Array.isArray(row.branches) || row.branches.length > MAX_REPORT_BRANCHES$1) throw new Error("Invalid session usage branches");
		branches = row.branches.map(parseSessionUsageBranch);
	}
	let gaps;
	if (row.gaps !== void 0) {
		if (!Array.isArray(row.gaps) || row.gaps.length > MAX_REPORT_GAPS$1) throw new Error("Invalid session usage gaps");
		gaps = row.gaps.map(parseSessionUsageGap);
	}
	return {
		sessionId: parseSessionUsageId(row.sessionId),
		generatedAt: sessionUsageInteger(row.generatedAt, "generatedAt"),
		...startedAt === void 0 ? {} : { startedAt },
		requests: sessionUsageInteger(row.requests, "requests"),
		turns: sessionUsageInteger(row.turns, "turns", Number.MAX_SAFE_INTEGER),
		totals: parseSessionUsageTotals(row.totals),
		byModel,
		byTurn,
		...cost === void 0 ? {} : { costMicroCents: cost },
		...peak === void 0 ? {} : { peakExtraMicroCents: peak },
		costComplete: row.costComplete,
		...main === void 0 ? {} : { main },
		...task === void 0 ? {} : { task },
		...team === void 0 ? {} : { team },
		...subagents === void 0 ? {} : { subagents },
		...branches === void 0 ? {} : { branches },
		...gaps === void 0 ? {} : { gaps }
	};
}
// src/shared/analytics.ts
const ANALYTICS_RANGES = [
	"today",
	"7d",
	"30d",
	"90d"
];
const ANALYTICS_TOTAL_FIELDS = [
	"requests",
	"inputTokens",
	"outputTokens",
	"cacheReadTokens",
	"cacheWrite5mTokens",
	"cacheWrite1hTokens",
	"cacheWriteTokens",
	"tokens",
	"costMicroCents"
];
function object$1(value, field) {
	if (value === null || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid analytics " + field);
	return value;
}
function integer(value, field) {
	if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0 || value > 864e13) throw new Error("Invalid analytics " + field);
	return value;
}
function text(value, field, max = 128) {
	if (typeof value !== "string" || value.length === 0 || value.length > max || /[\u0000-\u001f\u007f]/.test(value)) throw new Error("Invalid analytics " + field);
	return value;
}
function parseAnalyticsQuery(value) {
	const row = object$1(value, "query");
	const accountRef = parseRef(row.accountRef);
	if (!ANALYTICS_RANGES.includes(row.range)) throw new Error("Invalid analytics range");
	if (row.refresh !== void 0 && typeof row.refresh !== "boolean") throw new Error("Invalid analytics refresh");
	if (row.includeDays !== void 0 && typeof row.includeDays !== "boolean") throw new Error("Invalid analytics includeDays");
	return {
		accountRef,
		range: row.range,
		...row.refresh === void 0 ? {} : { refresh: row.refresh },
		...row.includeDays ? { includeDays: true } : {}
	};
}
function analyticsTotals(value) {
	const row = object$1(value, "totals");
	const totals = {};
	for (const field of ANALYTICS_TOTAL_FIELDS) {
		if (typeof row[field] !== "string" || !/^(?:0|[1-9]\d*)$/.test(row[field])) throw new Error("Invalid analytics " + field);
		totals[field] = row[field];
	}
	return totals;
}
function parseAnalyticsReport(value) {
	const row = object$1(value, "report");
	const range = object$1(row.range, "range");
	const from = integer(range.from, "range.from");
	const to = integer(range.to, "range.to");
	if (from > to || row.timeZone !== "UTC" || !ANALYTICS_RANGES.includes(row.period) || !Array.isArray(row.byModel)) throw new Error("Invalid analytics report");
	if (row.byDay !== void 0 && (!Array.isArray(row.byDay) || row.byDay.length > 90)) throw new Error("Invalid analytics days");
	const byDay = row.byDay?.map((value) => {
		const day = object$1(value, "day");
		if (!validReleaseDate(day.day)) throw new Error("Invalid analytics day");
		return {
			day: day.day,
			...analyticsTotals(day)
		};
	});
	return {
		...byDay ? { byDay } : {},
		accountRef: parseRef(row.accountRef),
		source: text(row.source, "source"),
		generatedAt: integer(row.generatedAt, "generatedAt"),
		period: row.period,
		range: {
			from,
			to
		},
		timeZone: "UTC",
		totals: analyticsTotals(row.totals),
		byModel: row.byModel.map((value) => {
			const model = object$1(value, "model");
			return {
				provider: text(model.provider, "provider", 1024),
				model: text(model.model, "model", 1024),
				...analyticsTotals(model)
			};
		})
	};
}
// src/shared/rpc.ts
function strictCodec(name, parse) {
	return {
		mode: "strict",
		typeSymbol: "dsh-opencode-go#" + name,
		schema: { parse },
		create: () => ({ parse }),
		decode: parse
	};
}
const catalogCodec = strictCodec("GoModelCatalog", parseGoModelCatalog);
const probeInputCodec = strictCodec("ConnectionProbeInput", parseConnectionProbeInput);
const probeResultCodec = strictCodec("ProbeEndpointResult", parseProbeEndpointResult);
const modelsRemote = {
	package: "dsh-opencode-go",
	descriptors: [{
		id: "dsh-opencode-go#opencodeGoModels/read",
		service: "opencodeGoModels",
		namespace: "opencodeGoModels",
		method: "read",
		invocation: { kind: "direct" },
		parameters: [],
		result: catalogCodec
	}, {
		id: "dsh-opencode-go#opencodeGoModels/probe",
		service: "opencodeGoModels",
		namespace: "opencodeGoModels",
		method: "probe",
		invocation: { kind: "direct" },
		parameters: [{
			name: "input",
			wire: "input",
			source: "json",
			codec: probeInputCodec
		}],
		result: probeResultCodec
	}]
};
const usageCodec = strictCodec("GoUsage", parseGoUsage);
const refCodec = strictCodec("AccountRef", parseRef);
const usageRemote = {
	package: "dsh-opencode-go",
	descriptors: [{
		id: "dsh-opencode-go#opencodeGoUsage/read",
		service: "opencodeGoUsage",
		namespace: "opencodeGoUsage",
		method: "read",
		invocation: { kind: "direct" },
		parameters: [],
		result: usageCodec
	}, {
		id: "dsh-opencode-go#opencodeGoUsage/readAccount",
		service: "opencodeGoUsage",
		namespace: "opencodeGoUsage",
		method: "readAccount",
		invocation: { kind: "direct" },
		parameters: [{
			name: "ref",
			wire: "ref",
			source: "json",
			codec: refCodec
		}],
		result: usageCodec
	}]
};
const sessionIdCodec = strictCodec("SessionId", parseSessionId);
const sessionAccountCodec = strictCodec("SessionAccount", parseSessionAccount);
const sessionParameter = {
	name: "sessionId",
	wire: "sessionId",
	source: "json",
	codec: sessionIdCodec
};
const commandCodec = strictCodec("AccountCommand", parseAccountCommand);
const resultCodec = strictCodec("AccountCommandResult", parseWriteResult);
const accountPoolCodec = strictCodec("AccountPoolStatus", parseAccountPoolStatus);
const accountsRemote = {
	package: "dsh-opencode-go",
	descriptors: [
		{
			id: "dsh-opencode-go#opencodeGoAccounts/execute",
			service: "opencodeGoAccounts",
			namespace: "opencodeGoAccounts",
			method: "execute",
			invocation: { kind: "direct" },
			parameters: [{
				name: "command",
				wire: "command",
				source: "json",
				codec: commandCodec
			}],
			result: resultCodec
		},
		{
			id: "dsh-opencode-go#opencodeGoAccounts/readPool",
			service: "opencodeGoAccounts",
			namespace: "opencodeGoAccounts",
			method: "readPool",
			invocation: { kind: "direct" },
			parameters: [],
			result: accountPoolCodec
		},
		{
			id: "dsh-opencode-go#opencodeGoAccounts/followSession",
			service: "opencodeGoAccounts",
			namespace: "opencodeGoAccounts",
			method: "followSession",
			mode: "stream",
			invocation: { kind: "direct" },
			parameters: [sessionParameter],
			cancellation: { parameter: "signal" },
			result: sessionAccountCodec
		},
		{
			id: "dsh-opencode-go#opencodeGoAccounts/selectSession",
			service: "opencodeGoAccounts",
			namespace: "opencodeGoAccounts",
			method: "selectSession",
			invocation: { kind: "direct" },
			parameters: [sessionParameter, {
				name: "ref",
				wire: "ref",
				source: "json",
				codec: refCodec
			}],
			result: sessionAccountCodec
		}
	]
};
const queryCodec = strictCodec("AnalyticsQuery", parseAnalyticsQuery);
const reportCodec = strictCodec("AnalyticsReport", parseAnalyticsReport);
const analyticsRemote = {
	package: "dsh-opencode-go",
	descriptors: [{
		id: "dsh-opencode-go#opencodeGoAnalytics/read",
		service: "opencodeGoAnalytics",
		namespace: "opencodeGoAnalytics",
		method: "read",
		invocation: { kind: "direct" },
		parameters: [{
			name: "query",
			wire: "query",
			source: "json",
			codec: queryCodec
		}],
		cancellation: { parameter: "signal" },
		result: reportCodec
	}]
};
const sessionUsageRemote = {
	package: "dsh-opencode-go",
	descriptors: [{
		id: "dsh-opencode-go#opencodeGoSessionUsage/read",
		service: "opencodeGoSessionUsage",
		namespace: "opencodeGoSessionUsage",
		method: "read",
		invocation: { kind: "direct" },
		parameters: [{
			...sessionParameter,
			codec: strictCodec("SessionUsageId", parseSessionUsageId)
		}],
		result: strictCodec("SessionUsageReport", parseSessionUsageReport)
	}, {
		id: "dsh-opencode-go#opencodeGoSessionUsage/changes",
		service: "opencodeGoSessionUsage",
		namespace: "opencodeGoSessionUsage",
		method: "changes",
		mode: "stream",
		invocation: { kind: "direct" },
		cancellation: { parameter: "signal" },
		parameters: [{
			...sessionParameter,
			codec: strictCodec("SessionUsageId", parseSessionUsageId)
		}],
		result: strictCodec("SessionUsageId", parseSessionUsageId)
	}]
};
const goRemote = {
	package: "dsh-opencode-go",
	descriptors: [
		...usageRemote.descriptors,
		...modelsRemote.descriptors,
		...accountsRemote.descriptors,
		...analyticsRemote.descriptors,
		...sessionUsageRemote.descriptors
	]
};
// src/shared/contracts.ts
const PROVIDER_ID = "dsh-opencode-go";
const DISPLAY_NAME = "DSH OpenCode Go";
const DEFAULT_BASE_URL = "https://opencode.ai/inference/go/v1";
const DEFAULT_TRANSPORT = "websocket";
const DEFAULT_STREAM_IDLE_TIMEOUT_MS = 3e5;
const DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS = 6e4;
const DEFAULT_REQUEST_TIMEOUT_MS = 18e5;
/**
* Reports whether a parsed URL carries a query or fragment, including an empty
* trailing `?` or `#` where WHATWG `URL.search` and `URL.hash` are `""`.
*/
function hasQueryOrFragment(url) {
	return url.href.includes("?") || url.href.includes("#");
}
function assertProxyURL(raw) {
	const value = raw?.trim() ?? "";
	if (!value) return "";
	let url;
	try {
		url = new URL(value);
	} catch {
		throw new Error("OpenCode Go: proxy address must be a valid URL");
	}
	if (![
		"http:",
		"https:",
		"socks5:"
	].includes(url.protocol)) throw new Error("OpenCode Go: proxy address must use http://, https:// or socks5://");
	if (!url.hostname || url.port === "0" || url.pathname !== "" && url.pathname !== "/" || hasQueryOrFragment(url)) throw new Error("OpenCode Go: proxy address must contain a host and optional port, without a path, query or fragment");
	try {
		decodeURIComponent(url.username);
		decodeURIComponent(url.password);
	} catch {
		throw new Error("OpenCode Go: proxy credentials contain invalid URL encoding");
	}
	return url.href;
}
const USAGE_DISPLAY_MODES = [
	"auto",
	"always",
	"off"
];
const DEFAULT_USAGE_DISPLAY = "auto";
const USAGE_PILL_STYLES = [
	"badge",
	"concentric",
	"fill",
	"bars",
	"rings"
];
const DEFAULT_USAGE_PILL_STYLE = "badge";
const USAGE_PANEL_STYLES = [
	"precision",
	"tonal",
	"segmented"
];
const DEFAULT_USAGE_PANEL_STYLE = "precision";
const USAGE_PILL_MONTHLY_BORDER_MODES = [
	"off",
	"always",
	"alert"
];
const DEFAULT_USAGE_PILL_MONTHLY_BORDER = "alert";
const SIDEBAR_QUOTA_STYLES = [
	"segmented",
	"gauge",
	"compact"
];
const DEFAULT_SIDEBAR_QUOTA_STYLE = "segmented";
const OPENCODE_GO_THEMES = ["native", "classic"];
const DEFAULT_OPENCODE_GO_THEME = "native";
const SETTINGS_NAMESPACE = "llm-opencode-go";
const PROFILE_ENTRY_ID = "opencode-go";
const DEFAULT_RETRYABLE_CODES = [
	"EMPTY_RESPONSE",
	"INVALID_TOOL_ARGUMENTS",
	"RATE_LIMIT",
	"SERVER",
	"STREAM_CLOSED",
	"TIMEOUT",
	"TRANSPORT"
];
function resolveGoBackoff(backoff = {}) {
	return {
		...backoff,
		initialDelayMs: backoff.initialDelayMs ?? Math.min(2e3, backoff.maxDelayMs ?? 1e4),
		maxDelayMs: backoff.maxDelayMs ?? Math.max(1e4, backoff.initialDelayMs ?? 2e3),
		jitterRatio: backoff.jitterRatio ?? .2
	};
}
function defaultGoRetryPolicy() {
	return resolveGoRetryPolicyInput();
}
function resolveGoRetryPolicyInput(policy) {
	const backoff = resolveGoBackoff(policy?.backoff);
	if (policy?.mode === "always") return {
		...policy,
		backoff
	};
	return {
		...policy,
		mode: policy?.mode ?? "normal",
		maxRetries: policy?.maxRetries ?? 10,
		retryableCodes: policy?.retryableCodes ?? [...DEFAULT_RETRYABLE_CODES],
		backoff
	};
}
// src/host/remotes.ts
function registerGoRemotes(ctx) {
	ctx.inject(["typert"], (scope) => {
		scope.effect(() => scope.typert.register({
			package: goRemote.package,
			face: "host",
			schemas: [],
			model: {
				services: [],
				events: [],
				objects: []
			},
			invocations: goRemote.descriptors
		}));
	});
}
// src/host/cache-file.ts
function cachePath(name) {
	return resolve(process.env.DSH_HOME?.trim() || join(homedir(), ".dsh"), "cache", "dsh-opencode-go", name);
}
async function writeCacheFile(path, value, maxBytes) {
	const temporary = path + ".tmp-" + randomUUID();
	try {
		const content = JSON.stringify(value);
		if (maxBytes !== void 0 && Buffer.byteLength(content) > maxBytes) return false;
		await mkdir(dirname(path), {
			recursive: true,
			mode: 448
		});
		await writeFile(temporary, content, {
			flag: "wx",
			mode: 384
		});
		await rename(temporary, path);
		return true;
	} catch {
		await rm(temporary, { force: true }).catch(() => {});
		return false;
	}
}
// src/host/accounts/affinity.ts
const digest$1 = /* @__PURE__ */ __name((...values) => createHash("sha256").update(JSON.stringify(values)).digest("hex"), "digest");
const MAX_BINDINGS = 4096;
var SessionAffinity = class {
	file;
	entries = /* @__PURE__ */ new Map();
	writing;
	dirty = false;
	constructor(file = cachePath("go.sessions.json")) {
		this.file = file;
		try {
			const stat = statSync(file);
			if (!stat.isFile() || stat.size > 1048576) return;
			const rows = JSON.parse(readFileSync(file, "utf8"));
			if (!Array.isArray(rows)) return;
			for (const row of rows.slice(-4096)) if (Array.isArray(row) && row.length === 2 && row.every((s) => typeof s === "string" && /^[a-f0-9]{64}$/.test(s))) this.entries.set(row[0], row[1]);
		} catch {}
	}
	restore(session, gateway, accounts) {
		const hash = this.entries.get(digest$1(session));
		return hash && accounts.find((a) => a.enabled !== false && digest$1(gateway, a.id, a.apiKeyEnv) === hash)?.apiKeyEnv;
	}
	save(session, gateway, account) {
		const key = digest$1(session);
		const value = digest$1(gateway, account.id, account.apiKeyEnv);
		if (this.entries.get(key) === value) return;
		this.entries.delete(key);
		this.entries.set(key, value);
		if (this.entries.size > MAX_BINDINGS) this.entries.delete(this.entries.keys().next().value);
		this.schedule();
	}
	forget(session) {
		if (this.entries.delete(digest$1(session))) this.schedule();
	}
	forgetAccount(gateway, account) {
		const target = digest$1(gateway, account.id, account.apiKeyEnv);
		let removed = false;
		for (const [key, value] of this.entries) if (value === target) {
			this.entries.delete(key);
			removed = true;
		}
		if (removed) this.schedule();
	}
	schedule() {
		if (this.writing) {
			this.dirty = true;
			return;
		}
		this.dirty = false;
		this.writing = writeCacheFile(this.file, [...this.entries]).then(() => {
			this.writing = void 0;
			if (this.dirty) this.schedule();
		});
	}
	async flush() {
		while (this.writing) await this.writing;
	}
};
// src/host/redaction.ts
const DIAGNOSTIC_PROTOCOLS = /* @__PURE__ */ new Set([
	"http:",
	"https:",
	"ws:",
	"wss:",
	"socks:",
	"socks4:",
	"socks4a:",
	"socks5:",
	"socks5h:"
]);
const TRAILING_PROSE_PUNCTUATION = /* @__PURE__ */ new Set([
	".",
	",",
	";",
	":",
	"!",
	"`"
]);
function splitTrailingDelimiter(value) {
	let end = value.length;
	let openParens = 0;
	let closeParens = 0;
	let openBrackets = 0;
	let closeBrackets = 0;
	for (const ch of value) if (ch === "(") openParens++;
	else if (ch === ")") closeParens++;
	else if (ch === "[") openBrackets++;
	else if (ch === "]") closeBrackets++;
	while (end > 0) {
		const ch = value[end - 1];
		if (TRAILING_PROSE_PUNCTUATION.has(ch)) end--;
		else if (ch === ")" && closeParens > openParens) {
			closeParens--;
			end--;
		} else if (ch === "]" && closeBrackets > openBrackets) {
			closeBrackets--;
			end--;
		} else break;
	}
	return [value.slice(0, end), value.slice(end)];
}
function diagnosticURL(raw) {
	let url;
	try {
		url = new URL(raw);
	} catch {
		return "[redacted URL]";
	}
	if (!url.host || !DIAGNOSTIC_PROTOCOLS.has(url.protocol)) return "[redacted URL]";
	url.username = "";
	url.password = "";
	url.search = "";
	url.hash = "";
	return url.href;
}
function canonicalEscapes(text) {
	return text.replaceAll("\\/", "/").replace(/%[\da-f]{1,2}/gi, (escape) => escape.toUpperCase());
}
function secretVariants(secret) {
	const value = secret.toWellFormed();
	const encoded = encodeURIComponent(value);
	const strict = encoded.replace(/[!'()*]/g, (char) => "%" + char.charCodeAt(0).toString(16));
	const form = new URLSearchParams({ key: value }).toString().slice(4);
	return [
		secret,
		value,
		JSON.stringify(secret).slice(1, -1),
		encoded,
		strict,
		form
	].map(canonicalEscapes);
}
function redact(text, options, incomplete = false) {
	const secrets = [options.apiKey];
	for (const endpoint of [options.baseURL, options.proxyURL]) {
		if (!endpoint) continue;
		let url;
		try {
			url = new URL(endpoint);
		} catch {
			return "[REDACTED]";
		}
		try {
			for (const credential of [url.username, url.password]) if (credential) secrets.push(credential, decodeURIComponent(credential));
			if (url.username || url.password) secrets.push(Buffer.from(`${decodeURIComponent(url.username)}:${decodeURIComponent(url.password)}`).toString("base64"));
		} catch {
			return "[REDACTED]";
		}
	}
	text = canonicalEscapes(text);
	const variants = [...new Set(secrets.filter(Boolean).flatMap(secretVariants))].sort((left, right) => right.length - left.length);
	for (const secret of variants) {
		text = text.replaceAll(secret, "[REDACTED]");
		if (incomplete) {
			for (let length = Math.min(secret.length - 1, text.length); length > 0; length--) if (text.endsWith(secret.slice(0, length))) {
				text = text.slice(0, -length) + "[REDACTED]";
				break;
			}
		}
	}
	return text.replace(/\b(Bearer|Basic|DPoP)(\s+)([^\s"'<>]+)/gi, (match, scheme, space, token) => {
		const [clean, trailing] = splitTrailingDelimiter(token);
		return clean ? `${scheme}${space}[REDACTED]${trailing}` : match;
	}).replace(/\b(authorization|proxy-authorization|cookie|set-cookie)\b(["']?\s*:\s*)("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\r\n]+)/gi, "$1$2[REDACTED]").replace(/\b(api[_ -]?key|access[_ -]?token|refresh[_ -]?token|client[_ -]?secret|token|password|secret|authorization|cookie)\b(["']?\s*[:=]\s*)("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\s,;<>]+)/gi, "$1$2[REDACTED]").replace(/(?:https?|wss?|socks(?:4a?|5h?)?):\/\/[^\s<>"']+/gi, (match) => {
		const [clean, trailing] = splitTrailingDelimiter(match);
		return `${diagnosticURL(clean)}${trailing}`;
	});
}
// src/host/transport.ts
function waitWithSignal(work, signal, abortReason = (signal) => signal.reason) {
	if (!signal) return Promise.resolve().then(work);
	if (signal.aborted) return Promise.reject(abortReason(signal));
	return new Promise((resolve, reject) => {
		const cleanup = () => {
			signal.removeEventListener("abort", abort);
		};
		const abort = () => {
			cleanup();
			reject(abortReason(signal));
		};
		signal.addEventListener("abort", abort, { once: true });
		Promise.resolve().then(() => {
			signal.throwIfAborted();
			return work();
		}).then((value) => {
			cleanup();
			resolve(value);
		}, (error) => {
			cleanup();
			reject(error);
		});
	});
}
function bareHostConnector(connector) {
	const bare = (host) => host.replace(/^\[|\]$/g, "");
	return (options, callback) => connector({
		...options,
		hostname: bare(options.hostname),
		host: options.host && bare(options.host)
	}, callback);
}
const socksProxyConnector = bareHostConnector(buildConnector({ timeout: 1e4 }));
const goOrigin = new URL(DEFAULT_BASE_URL).origin;
function asFetchDispatcher(dispatcher) {
	return dispatcher;
}
var ProxyTransport = class {
	current;
	retired = /* @__PURE__ */ new Set();
	disposed = false;
	dispatcherFor(raw) {
		if (this.disposed) throw new Error("OpenCode Go proxy transport is disposed");
		const address = assertProxyURL(raw);
		if (!address) {
			this.retire();
			return;
		}
		if (this.current?.address !== address) {
			const url = new URL(address);
			const agent = url.protocol === "socks5:" ? new Socks5ProxyAgent(url, { connect: socksProxyConnector }) : new ProxyAgent({
				uri: address,
				proxyTunnel: true
			});
			const dispatcher = new Dispatcher1Wrapper(agent);
			this.retire();
			this.current = {
				address,
				dispatcher
			};
		}
		return this.current.dispatcher;
	}
	forProxy(raw) {
		const address = assertProxyURL(raw);
		if (!address) {
			this.retire();
			return;
		}
		return async (input, init) => {
			const options = {
				...init,
				dispatcher: asFetchDispatcher(this.dispatcherFor(address))
			};
			return globalThis.fetch(input, options);
		};
	}
	forInference(baseURL, proxyURL) {
		const proxied = this.forProxy(proxyURL);
		if (proxied) return proxied;
		if (new URL(baseURL).origin !== goOrigin) return globalThis.fetch;
		return (input, init) => {
			const options = {
				...init,
				dispatcher: asFetchDispatcher(new Dispatcher1Wrapper(getGlobalDispatcher()))
			};
			return globalThis.fetch(input, options);
		};
	}
	retire() {
		if (!this.current) return;
		const { dispatcher } = this.current;
		this.current = void 0;
		this.retired.add(dispatcher);
		dispatcher.close().catch(() => dispatcher.destroy()).catch(() => {}).finally(() => {
			this.retired.delete(dispatcher);
		});
	}
	async dispose() {
		this.disposed = true;
		const dispatchers = [...this.retired, ...this.current ? [this.current.dispatcher] : []];
		this.current = void 0;
		this.retired.clear();
		await Promise.all(dispatchers.map((dispatcher) => dispatcher.destroy().catch(() => {})));
	}
};
const RETRYABLE_CODES = /* @__PURE__ */ new Set([
	"ECONNRESET",
	"EPIPE",
	"UND_ERR_SOCKET",
	"EAI_AGAIN"
]);
function transportCause(error) {
	let code;
	for (let depth = 0; depth < 5 && error !== null && typeof error === "object"; depth++) {
		if (error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError")) return { timeout: true };
		if ("code" in error && typeof error.code === "string") code ??= error.code;
		error = "cause" in error ? error.cause : void 0;
	}
	return { code };
}
function retryableTransportFailure(error) {
	return !(error instanceof SyntaxError || error instanceof RangeError) && RETRYABLE_CODES.has(transportCause(error).code ?? "");
}
function transportFailure(error) {
	const { timeout, code } = transportCause(error);
	if (timeout) return "request timed out or was aborted";
	return code && /^[A-Z][A-Z0-9_]+$/.test(code) ? "network error (" + code + ")" : "network request failed";
}
async function fetchJsonResponse(url, init, maxBytes, encoding = "identity", fetcher = globalThis.fetch, readError) {
	if ((init.method ?? "GET").toUpperCase() !== "GET") throw new TypeError("JSON requests must use GET");
	const headers = new Headers(init.headers);
	headers.set("accept-encoding", encoding);
	const options = {
		...init,
		method: "GET",
		headers
	};
	const signal = init.signal ?? void 0;
	for (let attempt = 0;; attempt += 1) {
		signal?.throwIfAborted();
		try {
			const response = await waitWithSignal(async () => {
				const response = await fetcher(url, options);
				if (signal?.aborted) {
					cancelResponse(response, signal.reason);
					signal.throwIfAborted();
				}
				return response;
			}, signal);
			if (!response.ok) {
				if (readError) {
					let body;
					try {
						body = await waitWithSignal(() => readError(response), signal);
					} catch {
						signal?.throwIfAborted();
					} finally {
						cancelResponse(response);
					}
					signal?.throwIfAborted();
					return {
						response,
						body
					};
				}
				cancelResponse(response);
				signal?.throwIfAborted();
				return {
					response,
					body: void 0
				};
			}
			const body = await readJsonResponse(response, maxBytes, {
				gzip: encoding === "gzip",
				signal
			});
			signal?.throwIfAborted();
			return {
				response,
				body
			};
		} catch (error) {
			signal?.throwIfAborted();
			if (attempt > 0 || !retryableTransportFailure(error)) throw error;
			await setTimeout$1(150, void 0, { signal });
		}
	}
}
function cancelResponse(response, reason) {
	response.body?.cancel(reason).catch(() => {});
}
async function readBody(response, maxBytes, signal, preview) {
	const chunks = [];
	let size = 0;
	let reader;
	try {
		signal?.throwIfAborted();
		reader = response.body?.getReader();
		if (!reader) return {
			bytes: Buffer.alloc(0),
			incomplete: false
		};
		const read = reader.read.bind(reader);
		while (true) {
			const { done, value } = await waitWithSignal(read, signal);
			signal?.throwIfAborted();
			if (done) break;
			const remaining = maxBytes - size;
			if (preview && value.byteLength >= remaining) {
				chunks.push(value.subarray(0, remaining));
				reader.cancel().catch(() => {});
				return {
					bytes: Buffer.concat(chunks, maxBytes),
					incomplete: true
				};
			}
			if (value.byteLength > remaining) throw new RangeError(`Response body exceeds ${maxBytes} byte limit`);
			size += value.byteLength;
			chunks.push(value);
		}
		return {
			bytes: Buffer.concat(chunks, size),
			incomplete: false
		};
	} catch (error) {
		if (reader) reader.cancel(error).catch(() => {});
		else cancelResponse(response, error);
		if (!preview) throw error;
		return {
			bytes: Buffer.concat(chunks, size),
			incomplete: true
		};
	} finally {
		reader?.releaseLock();
	}
}
async function readBoundedBody(response, maxBytes, signal) {
	return (await readBody(response, maxBytes, signal, false)).bytes;
}
async function readGzipBody(bytes, maxBytes, signal) {
	const chunks = [];
	let size = 0;
	await pipeline(Readable.from([bytes]), createGunzip(), new Writable({ write(chunk, _encoding, done) {
		if (chunk.length > maxBytes - size) {
			done(/* @__PURE__ */ new RangeError(`Response body exceeds ${maxBytes} byte limit`));
			return;
		}
		size += chunk.length;
		chunks.push(chunk);
		done();
	} }), { signal: signal ?? void 0 });
	return Buffer.concat(chunks, size);
}
async function readJsonResponse(response, maxBytes, options = {}) {
	const signal = options.signal ?? void 0;
	let bytes = await readBoundedBody(response, maxBytes, signal);
	if (options.gzip && bytes[0] === 31 && bytes[1] === 139) try {
		bytes = await readGzipBody(bytes, maxBytes, signal);
	} catch (error) {
		options.signal?.throwIfAborted();
		if (error instanceof RangeError) throw error;
		throw new SyntaxError("Response is not valid gzip", { cause: error });
	}
	signal?.throwIfAborted();
	try {
		return JSON.parse(new TextDecoder().decode(bytes));
	} catch (error) {
		throw new SyntaxError("Response is not valid JSON", { cause: error });
	}
}
const MAX_BODY_BYTES$1 = 16384;
const BODY_READ_TIMEOUT_MS = 1e3;
const MAX_REASON_CHARS = 256;
function errorMessage(value) {
	if (typeof value === "string") return value;
	if (!value || typeof value !== "object" || Array.isArray(value)) return void 0;
	const error = value;
	for (const field of [
		"message",
		"detail",
		"reason",
		"error_description"
	]) if (typeof error[field] === "string" && error[field].trim()) return error[field];
	return errorMessage(error.data) ?? (typeof error.type === "string" ? error.type : typeof error.code === "string" ? error.code : void 0);
}
async function readUsageError(response, options) {
	const signal = AbortSignal.any([options.signal, AbortSignal.timeout(BODY_READ_TIMEOUT_MS)]);
	const { bytes, incomplete } = await readBody(response, MAX_BODY_BYTES$1, signal, true);
	let text = bytes.toString("utf8").replace(/\uFFFD$/, "");
	try {
		const body = JSON.parse(text);
		text = errorMessage(body && typeof body === "object" && "error" in body ? body.error : void 0) ?? errorMessage(body) ?? "";
	} catch {
		if (/^\s*[\[{]/.test(text)) return void 0;
	}
	text = redact(text, options, incomplete).replace(/<!--[\s\S]*?(?:-->|$)|<(script|style)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi, " ").replace(/<[^>]*>/g, " ").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim();
	return text ? text.slice(0, MAX_REASON_CHARS) + (text.length > MAX_REASON_CHARS || incomplete ? "…" : "") : void 0;
}
// src/host/llm/errors.ts
const MAX_BODY_BYTES = 16384;
const LARGE_CONTEXT_HINT_TOKENS = 2e5;
function largeContextServerHint(status, code, options) {
	if (code !== "SERVER" || status === void 0 || status < 500) return "";
	const { estimatedContextTokens, contextWindow } = options;
	if (estimatedContextTokens === void 0 || !Number.isFinite(estimatedContextTokens)) return "";
	if (!(estimatedContextTokens >= LARGE_CONTEXT_HINT_TOKENS || contextWindow !== void 0 && Number.isFinite(contextWindow) && contextWindow > 0 && estimatedContextTokens >= contextWindow * .5)) return "";
	return ` [Large context (~${Math.round(estimatedContextTokens / 1e3)}k tokens). If this persists, try /compact or start a new session.]`;
}
function overloaded(message) {
	return /\b(?:inference service|server|model|upstream|service) (?:is )?(?:temporarily )?overloaded\b/i.test(message);
}
function certificateFailure(reason) {
	let failure = reason;
	for (let i = 0; i < 6 && failure instanceof Error; i++, failure = failure.cause) {
		const detail = ("code" in failure && typeof failure.code === "string" ? failure.code : "") + " " + failure.message;
		if (/ERR_(?:TLS_)?CERT_|CERT_HAS_EXPIRED|CERT_NOT_YET_VALID|CERT_SIGNATURE_FAILURE|CERT_REVOKED/i.test(detail) || /UNABLE_TO_(?:GET_ISSUER_CERT|VERIFY_LEAF_SIGNATURE)|HOSTNAME_MISMATCH|UNKNOWN_CA/i.test(detail) || /certificate verify failed|self[ _-]signed[ _-]cert/i.test(detail)) return true;
	}
	return false;
}
function untypedCode(message) {
	if (isContextWindowExceededError(message)) return CONTEXT_WINDOW_EXCEEDED_CODE;
	if (isQuotaExceededError(message)) return QUOTA_EXCEEDED_CODE;
	if (/\b(?:401|403)\b/.test(message)) return "AUTH";
	if (overloaded(message)) return "SERVER";
	if (/\b429\b|rate.?limit/i.test(message)) return "RATE_LIMIT";
	if (/\b(?:400|413)\b|invalid.?request|failed to buffer the request body:\s*length limit exceeded|payload too large|request body too large/i.test(message)) return "INVALID_REQUEST";
	if (/\b5\d\d\b/.test(message)) return "SERVER";
	if (/\btime(?:d)?\s*out\b|timeout/i.test(message)) return "TIMEOUT";
	if (/stream ended (?:before|without)\b/i.test(message)) return "TRANSPORT";
	if (/\b(?:network|connection|socket|fetch)\b|\bECONN[A-Z]+\b/i.test(message) || /\b(?:other side closed|HTTP2 request did not get a response|WebSocket closed unexpectedly)\b/i.test(message) || /\bterminated\b|premature close/i.test(message)) return "TRANSPORT";
	return "AI_ERROR";
}
function gatewayCode(reason, status = 0, body, budget = {}) {
	let error;
	let modelOnly = false;
	try {
		const parsed = typeof body === "string" ? JSON.parse(body) : body;
		error = parsed?.error && typeof parsed.error === "object" ? parsed.error : parsed;
		modelOnly = parsed !== null && typeof parsed === "object" && !Array.isArray(parsed) && typeof parsed.model === "string" && Object.keys(parsed).length === 1;
	} catch {}
	const types = [
		error?.type,
		error?.code,
		reason && "code" in reason ? reason.code : void 0
	].filter((value) => typeof value === "string").map((value) => value.replace(/[^a-z0-9]/gi, "").toLowerCase());
	if (types.some((type) => [
		"modelerror",
		"modelnotfound",
		"unknownmodel"
	].includes(type))) return "UNKNOWN_MODEL";
	if (types.some((type) => [
		"creditserror",
		"monthlylimiterror",
		"userlimiterror",
		"gousagelimiterror",
		"budgetlimiterror",
		"freeusagelimiterror",
		"freelimitgoactiveerror",
		"billingerror",
		"creditlimitexceeded",
		"usagenotincluded",
		"insufficientquota",
		"quotaexceeded"
	].includes(type))) return "QUOTA";
	if (types.some((type) => [
		"autherror",
		"authenticationerror",
		"invalidapikey",
		"invalidkey"
	].includes(type))) return "INVALID_CREDENTIAL";
	if (types.some((type) => [
		"regionerror",
		"datapolicyerror",
		"permissionerror",
		"permissiondenied"
	].includes(type))) return "PERMISSION_DENIED";
	const message = typeof error?.message === "string" ? error.message : typeof body === "string" && body.length > 0 ? body : typeof reason?.message === "string" ? reason.message : "";
	if ((status === 429 || status === 0) && (types.some((type) => [
		"overloaded",
		"overloadederror",
		"serveroverloaded",
		"modeloverloaded",
		"serviceoverloaded"
	].includes(type)) || overloaded(message))) return "SERVER";
	if (types.some((type) => ["ratelimiterror", "ratelimitexceeded"].includes(type)) && reason?._tag !== "QuotaExceeded") return "RATE_LIMIT";
	if (reason?._tag === "ContentFilter" || types.some((type) => [
		"contentpolicyviolation",
		"contentfilter",
		"sensitivewordsdetected",
		"cyberpolicy"
	].includes(type))) return "CONTENT_REFUSED";
	if (reason?._tag === "Network" && reason.transport === "http" && reason.delivery !== "rejected") {
		if (reason.delivery === "ambiguous" || reason.delivery === "accepted") return "AMBIGUOUS_DELIVERY";
		if (!reason.isRetryable || certificateFailure(reason)) return "NETWORK";
		if (status < 400) return "TRANSPORT";
	}
	if (status === 408 || status === 504) return "TIMEOUT";
	if (status >= 500) return "SERVER";
	switch (reason?._tag) {
		case "ContextOverflow": return CONTEXT_WINDOW_EXCEEDED_CODE;
		case "QuotaExceeded":
			if (status === 0 || status === 401 || status === 403 || status === 429) return QUOTA_EXCEEDED_CODE;
			break;
		case "RateLimit": return isQuotaExceededError(message) ? QUOTA_EXCEEDED_CODE : "RATE_LIMIT";
		case "Timeout": return "TIMEOUT";
		case "Network":
			if (reason.transport === "websocket" && reason.delivery !== "rejected") return "TRANSPORT";
			break;
		case "PayloadTooLarge":
		case "InvalidReasoning":
		case "MediaLimit": return "INVALID_REQUEST";
		case "Provider":
			if (reason.problem === "incomplete-stream") return "TRANSPORT";
			if (reason.problem === "internal") return "SERVER";
	}
	if (status === 404) return "UNKNOWN_MODEL";
	if (status === 429) return isQuotaExceededError(message) ? QUOTA_EXCEEDED_CODE : "RATE_LIMIT";
	if (reason?._tag === "Authentication" || [
		401,
		402,
		403
	].includes(status)) {
		if (isQuotaExceededError(message)) return QUOTA_EXCEEDED_CODE;
		if (/(?:invalid|incorrect|expired)[ _-]?(?:api[ _-]?)?key|invalid credential/i.test(message)) return "INVALID_CREDENTIAL";
		return status === 402 || status === 403 ? "PERMISSION_DENIED" : "AUTH";
	}
	if (reason?._tag === "InvalidRequest" || [
		400,
		413,
		422
	].includes(status)) {
		if (isContextWindowExceededError([
			error?.type,
			error?.code,
			message
		].join(" "))) return "CONTEXT_WINDOW_EXCEEDED";
		const { contextWindow, estimatedContextTokens, reservedMaxTokens = 0 } = budget;
		if (status === 400 && modelOnly && contextWindow !== void 0 && Number.isFinite(contextWindow) && contextWindow > 0 && estimatedContextTokens !== void 0 && Number.isFinite(estimatedContextTokens) && estimatedContextTokens >= 0 && Number.isFinite(reservedMaxTokens) && reservedMaxTokens >= 0 && estimatedContextTokens + reservedMaxTokens >= contextWindow * .8) return "CONTEXT_WINDOW_EXCEEDED";
		return "INVALID_REQUEST";
	}
	return "AI_ERROR";
}
function retryDelay(headers, retryAfterMs) {
	const raw = headers["retry-after"]?.trim();
	if (raw && !headers["retry-after-ms"]?.trim() && /^[a-z]/i.test(raw)) {
		const server = Date.parse(headers.date);
		const until = Date.parse(raw);
		if (Number.isFinite(until)) return until - (Number.isFinite(server) ? server : Date.now());
	}
	return retryAfterMs ?? (raw && /^\d+$/.test(raw) ? Number(raw) * 1e3 : void 0);
}
function gatewayFailure(options, error) {
	const raw = error instanceof Error ? error.message : String(error);
	let message = options.provider + "/" + options.model + ": " + redact(raw, options);
	if (error instanceof LlmError) {
		const hint = largeContextServerHint(error.failure.status, error.failure.code, options);
		return {
			...error.failure,
			message: message + hint
		};
	}
	if (!(error instanceof AIError)) return {
		code: untypedCode(raw),
		message
	};
	const { http, body } = error.reason;
	const bytes = Buffer.from((body ?? "").slice(0, 16385));
	const truncated = bytes.length > MAX_BODY_BYTES;
	const text = bytes.subarray(0, MAX_BODY_BYTES).toString("utf8").replace(/\uFFFD$/, "");
	const delay = http ? retryDelay(http.headers, error.retryAfterMs) : error.retryAfterMs;
	const retryAfter = delay !== void 0 && Number.isSafeInteger(delay) && delay > 0 ? { providerRetryAfterMs: delay } : {};
	if (!http || http.status < 400) return {
		code: gatewayCode(error.reason, 0, text || void 0, options),
		message,
		...retryAfter
	};
	const { status } = http;
	const code = gatewayCode(error.reason, status, text, options);
	message += ` [HTTP ${status}; response body: ${text ? "nonempty" : body === void 0 ? "unavailable" : "empty"}${truncated ? ", truncated" : ""}${body === void 0 ? ", incomplete read" : ""}]`;
	if (status === 413) message += " [Request body too large. Reduce attachment sizes or compact the conversation (/compact) before retrying.]";
	else if ((status === 400 || status === 422) && code !== "CONTENT_REFUSED") {
		const { maxTokens, contextWindow } = options;
		const allowance = typeof maxTokens === "number" ? `max_tokens=${maxTokens}` : "output allowance unavailable";
		const window = typeof contextWindow === "number" ? `; context window=${contextWindow}` : "";
		message += ` [${allowance}${window}. For context capacity failures, compact the conversation (/compact), then retry.]`;
	} else if (status >= 500) message += largeContextServerHint(status, code, options);
	return {
		code,
		message,
		status,
		...retryAfter
	};
}
// src/host/accounts/load.ts
const ACTIVE_MS = 3e5;
const QUOTA_FRESH_MS = 12e4;
var AccountLoadTracker = class {
	requests = /* @__PURE__ */ new Map();
	recent = /* @__PURE__ */ new Map();
	quotas = /* @__PURE__ */ new Map();
	previous;
	reserve(ref, session) {
		this.requests.set(ref, this.inFlight(ref) + 1);
		if (session) this.recent.set(session, {
			ref,
			at: Date.now()
		});
		this.previous = ref;
		return () => {
			const count = this.inFlight(ref) - 1;
			if (count > 0) this.requests.set(ref, count);
			else this.requests.delete(ref);
		};
	}
	inFlight(ref) {
		return this.requests.get(ref) ?? 0;
	}
	removeSession(id) {
		this.recent.delete(id);
	}
	invalidate(ref) {
		this.quotas.delete(ref);
	}
	update(ref, usage) {
		this.quotas.set(ref, {
			usage,
			at: Date.now()
		});
	}
	pressure(ref, now) {
		const snapshot = this.quotas.get(ref);
		if (!snapshot || now - snapshot.at >= QUOTA_FRESH_MS) return void 0;
		const windows = USAGE_WINDOWS.map((key) => snapshot.usage[key]).filter((row) => Date.parse(row.resetsAt) > now);
		return windows.length ? Math.max(...windows.map((row) => row.status === "rate-limited" ? 100 : row.percent)) : void 0;
	}
	exhausted(ref, now = Date.now()) {
		return this.pressure(ref, now) === 100;
	}
	snapshot(refs, now = Date.now()) {
		const counts = /* @__PURE__ */ new Map();
		for (const [id, { ref, at }] of this.recent) if (now - at >= ACTIVE_MS) this.recent.delete(id);
		else counts.set(ref, (counts.get(ref) ?? 0) + 1);
		return refs.map((ref) => ({
			inFlight: this.inFlight(ref),
			sessions: counts.get(ref) ?? 0
		}));
	}
	order(refs, now = Date.now()) {
		const start = this.previous ? refs.indexOf(this.previous) + 1 : 0;
		const rotated = [...refs.slice(start), ...refs.slice(0, start)];
		const loads = this.snapshot(rotated, now);
		const ranked = rotated.map((ref, i) => ({
			ref,
			...loads[i],
			pressure: this.pressure(ref, now)
		}));
		const compareQuota = ranked.every((row) => row.pressure !== void 0);
		return ranked.sort((a, b) => a.inFlight - b.inFlight || a.sessions - b.sessions || (compareQuota ? a.pressure - b.pressure : 0)).map((row) => row.ref);
	}
};
// src/host/migrations.ts
function migrateGatewayBaseURL(baseURL) {
	return baseURL.replace(/\/+$/, "") === "https://opencode.ai/zen/go/v1" ? DEFAULT_BASE_URL : baseURL;
}
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function removeRetiredSettings(raw) {
	if (!isRecord(raw)) return raw;
	let clean = raw;
	for (const key of [
		"autoSwitch",
		"autoAssignSubagents",
		"excludeDefaultFromSubagentPool",
		"goPlan",
		"freeEnabled",
		"freeBaseURL",
		"modelLimits",
		"modelCompactionManaged",
		"protocolOverrides",
		"imageCompression",
		"maxImages",
		"maxRequestImageBytes",
		"requestImagePixelBudget",
		"requestImageMaxBytes"
	]) {
		if (!Object.hasOwn(raw, key)) continue;
		if (clean === raw) clean = { ...raw };
		delete clean[key];
	}
	if (Object.hasOwn(raw, "usagePillBorderAlert")) {
		if (clean === raw) clean = { ...raw };
		const legacyMonthlyBorder = raw.usagePillBorderAlert;
		if (typeof legacyMonthlyBorder === "boolean" && raw.usagePillMonthlyBorder === void 0) clean = {
			...clean,
			usagePillMonthlyBorder: legacyMonthlyBorder ? "alert" : "off"
		};
		delete clean.usagePillBorderAlert;
	}
	const entries = raw.accounts;
	const hasRetiredFields = (row) => isRecord(row) && (Object.hasOwn(row, "participateInSubagentPool") || Object.hasOwn(row, "plan"));
	if (Array.isArray(entries) && entries.some(hasRetiredFields)) {
		const accounts = entries.map((account) => {
			if (!hasRetiredFields(account)) return account;
			const { participateInSubagentPool: _retired, plan: _plan, ...entry } = account;
			return entry;
		});
		clean = {
			...clean,
			accounts
		};
	}
	const visibility = raw.modelVisibility;
	if (isRecord(visibility)) {
		const entries = Object.entries(visibility);
		const active = entries.filter(([id]) => !id.startsWith("dsh-opencode-free/"));
		if (active.length !== entries.length) clean = {
			...clean,
			modelVisibility: Object.fromEntries(active)
		};
	}
	return clean;
}
function installProfileMigrations(ctx) {
	ctx.inject(["settings"], (settingsCtx) => {
		settingsCtx.effect(() => settingsCtx.settings.configure({ auto: false }, ctx.fiber));
		let migrating = false;
		const migrateSavedProfile = (cleanRetired = true) => {
			if (migrating || !settingsCtx.settings.writable) return;
			const row = settingsCtx.settings.describe().find((row) => row.ns === PROFILE_ENTRY_ID);
			const editor = settingsCtx.get("configEditor");
			const saved = editor?.configuration().find(({ entry }) => entry.options.id === PROFILE_ENTRY_ID);
			if (cleanRetired && editor && saved && removeRetiredSettings(saved.override) !== saved.override) {
				migrating = true;
				editor.edit(saved.entry, removeRetiredSettings).then(() => {
					migrating = false;
					migrateSavedProfile(false);
				}).catch(() => {
					migrating = false;
					ctx.logger.warn("llm-opencode-go: could not remove retired provider settings");
				});
				return;
			}
			if (!row) return;
			const user = row.user;
			if (typeof user?.baseURL !== "string") return;
			const baseURL = migrateGatewayBaseURL(user.baseURL);
			if (baseURL === user.baseURL) return;
			migrating = true;
			settingsCtx.settings.mutate(PROFILE_ENTRY_ID, [{
				op: "set",
				path: ["baseURL"],
				value: baseURL
			}], row.revision).catch(() => {
				ctx.logger.warn("llm-opencode-go: could not save migrated profile settings");
			}).finally(() => {
				migrating = false;
			});
		};
		settingsCtx.on("settings/document-updated", (ns) => {
			if (ns === "opencode-go") migrateSavedProfile();
		});
		migrateSavedProfile();
	});
}
// src/shared/setting-limits.ts
const SETTING_LIMITS = {
	refreshMinutes: {
		min: 1,
		max: 10080,
		step: 1,
		unit: "minutes",
		defaultValue: 60
	},
	streamIdleTimeoutMs: {
		min: Number.MIN_VALUE,
		max: MAX_TIMER_DELAY_MS,
		step: "any",
		unit: "ms",
		defaultValue: DEFAULT_STREAM_IDLE_TIMEOUT_MS
	},
	requestPreparationTimeoutMs: {
		min: 1,
		max: MAX_TIMER_DELAY_MS,
		step: 1,
		unit: "ms",
		defaultValue: DEFAULT_REQUEST_PREPARATION_TIMEOUT_MS
	},
	requestTimeoutMs: {
		min: 1,
		max: MAX_TIMER_DELAY_MS,
		step: 1,
		unit: "ms",
		defaultValue: DEFAULT_REQUEST_TIMEOUT_MS
	}
};
// src/host/config.ts
function numericSetting(name) {
	const { min, max, step, defaultValue } = SETTING_LIMITS[name];
	let field = z.number().min(min);
	if (step !== "any") field = field.step(step);
	if (max !== void 0) field = field.max(max);
	if (defaultValue !== void 0) field = field.default(defaultValue);
	return field;
}
const goBackoffSchema = z.object({
	initialDelayMs: z.number().min(Number.MIN_VALUE).max(MAX_TIMER_DELAY_MS),
	maxDelayMs: z.number().min(Number.MIN_VALUE).max(MAX_TIMER_DELAY_MS),
	jitterRatio: z.number().min(0).max(1)
}).default(resolveGoBackoff());
const goRetryPolicySchema = z.union([z.object({
	mode: z.const("normal").required(),
	maxRetries: z.number().step(1).min(0).max(Number.MAX_SAFE_INTEGER).default(10),
	retryableCodes: z.array(z.union([...RETRY_CODE_CHOICES.map((code) => z.const(code)), z.string().min(1)])).min(1).default([...DEFAULT_RETRYABLE_CODES]),
	backoff: goBackoffSchema
}), z.object({
	mode: z.const("always").required(),
	backoff: goBackoffSchema
})]);
const fields = {
	enabled: z.boolean().default(true).description({
		zh: "启用 OpenCode Go（在对话模型选择器中显示 Go 模型）",
		en: "Enable OpenCode Go (show Go models in conversations)"
	}),
	transport: z.union([z.const("websocket").description({
		zh: "WebSocket（优先）",
		en: "WebSocket"
	}), z.const("http").description({
		zh: "HTTP",
		en: "HTTP"
	})]).default(DEFAULT_TRANSPORT).description({
		zh: "传输协议（优先 WebSocket，不支持或失败时自动回退 HTTP）",
		en: "Transport (prefer WebSocket; fall back to HTTP on failure)"
	}),
	sidebarEntry: z.boolean().default(false),
	usageDisplay: z.union(USAGE_DISPLAY_MODES.map((mode) => z.const(mode))).default(DEFAULT_USAGE_DISPLAY),
	showSidebarQuota: z.boolean().default(false),
	showComposerQuota: z.boolean().default(true).description({
		zh: "输入框上方显示额度条（常驻显示当前账号 5h / 周 / 月已用）",
		en: "Keep the Go quota above the composer"
	}),
	showComposerUsage: z.boolean().default(true),
	sidebarQuotaStyle: z.union(SIDEBAR_QUOTA_STYLES.map((style) => z.const(style))).default(DEFAULT_SIDEBAR_QUOTA_STYLE),
	showModelMultiplier: z.boolean().default(true),
	usagePillStyle: z.union(USAGE_PILL_STYLES.map((style) => z.const(style))).default(DEFAULT_USAGE_PILL_STYLE),
	usagePanelStyle: z.union(USAGE_PANEL_STYLES.map((style) => z.const(style))).default(DEFAULT_USAGE_PANEL_STYLE),
	usagePillBorder: z.boolean().default(true),
	usagePillMonthlyBorder: z.union(USAGE_PILL_MONTHLY_BORDER_MODES.map((mode) => z.const(mode))).default(DEFAULT_USAGE_PILL_MONTHLY_BORDER),
	appearanceTheme: z.union(OPENCODE_GO_THEMES.map((theme) => z.const(theme))).default(DEFAULT_OPENCODE_GO_THEME),
	autoEnableNewModels: z.boolean().default(true),
	knownModelIds: z.array(z.string().required()).default([]),
	deferredModelIds: z.array(z.string().required()).default([]),
	modelVisibility: z.dict(z.boolean().required()).default({}),
	modelDefaultEffort: z.dict(z.string().required()).default({}),
	modelContextWindows: z.dict(z.number().step(1).min(1).max(Number.MAX_SAFE_INTEGER)).default({}),
	apiKeyEnv: z.string().role("credential-ref").pattern(ACCOUNT_REF_PATTERN).default(DEFAULT_ACCOUNT_REF),
	accountMode: z.union([z.const("single"), z.const("smart")]),
	singleAccountId: z.string().max(128),
	accounts: z.array(z.object({
		id: z.string().required(),
		name: z.string().required(),
		apiKeyEnv: z.string().role("credential-ref").pattern(ACCOUNT_REF_PATTERN).required(),
		enabled: z.boolean()
	})).max(20).default([]),
	baseURL: z.string().default(DEFAULT_BASE_URL).description({
		zh: "Go 网关地址（官方网关自动匹配端点，自定义网关填前缀）",
		en: "Go gateway URL (official endpoints auto-selected)"
	}),
	proxyURL: z.string().default("").description({
		zh: "代理地址（支持 HTTP(S) / SOCKS5，留空直连）",
		en: "Proxy address (HTTP(S) or SOCKS5; empty for direct)"
	}),
	refreshMinutes: numericSetting("refreshMinutes").description({
		zh: "目录缓存（分钟；模型目录本地缓存时长）",
		en: "Catalog cache (minutes)"
	}),
	streamIdleTimeoutMs: numericSetting("streamIdleTimeoutMs").description({
		zh: "流式空闲超时（流式事件间隔上限）",
		en: "Stream idle timeout"
	}),
	requestPreparationTimeoutMs: numericSetting("requestPreparationTimeoutMs").description({
		zh: "请求准备超时（路由、凭据与附件准备上限）",
		en: "Request preparation timeout"
	}),
	requestTimeoutMs: numericSetting("requestTimeoutMs").description({
		zh: "请求总超时（含重试与账号回退的整体上限）",
		en: "Request timeout"
	}),
	retryPolicy: goRetryPolicySchema.default(defaultGoRetryPolicy())
};
const PlainConfig = z.object(fields);
const DEFAULT_CONFIG = PlainConfig();
const DSH_GO_HIDDEN_FIELDS = /* @__PURE__ */ new Set([
	"sidebarEntry",
	"usageDisplay",
	"showSidebarQuota",
	"showComposerUsage",
	"sidebarQuotaStyle",
	"showModelMultiplier",
	"usagePillStyle",
	"usagePanelStyle",
	"usagePillBorder",
	"usagePillMonthlyBorder",
	"appearanceTheme",
	"apiKeyEnv",
	"accountMode",
	"singleAccountId",
	"accounts",
	"autoEnableNewModels",
	"knownModelIds",
	"deferredModelIds",
	"modelVisibility",
	"modelDefaultEffort",
	"modelContextWindows",
	"retryPolicy"
]);
const Config = z.object(Object.fromEntries(Object.entries(fields).map(([key, schema]) => [key, (DSH_GO_HIDDEN_FIELDS.has(key) ? schema.hidden() : schema).volatile()])));
function readConfig(config) {
	const keys = Object.keys(fields);
	const value = Object.assign({ ...DEFAULT_CONFIG }, Object.fromEntries(keys.map((key) => [key, config[key].get()])));
	return {
		...removeRetiredSettings(value),
		baseURL: migrateGatewayBaseURL(value.baseURL)
	};
}
function assertBaseURL(raw) {
	let url;
	try {
		url = new URL(raw);
	} catch {
		throw new Error(`llm-opencode-go: baseURL "${diagnosticURL(raw)}" is not a valid URL`);
	}
	if (url.username || url.password) throw new Error(`llm-opencode-go: baseURL must not embed credentials; remove the user:password@ part`);
	const display = diagnosticURL(raw);
	if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error(`llm-opencode-go: baseURL "${display}" must be http or https`);
	if (hasQueryOrFragment(url)) throw new Error(`llm-opencode-go: baseURL "${display}" must not carry a query or fragment`);
	return migrateGatewayBaseURL(url.toString().replace(/\/+$/, ""));
}
function assertApiKeyEnv(raw) {
	if (!ACCOUNT_REF_PATTERN.test(raw)) throw new Error(`llm-opencode-go: apiKeyEnv "${raw}" must be an environment variable name ([A-Za-z_][A-Za-z0-9_]*)`);
}
function validateGoConfig(value) {
	assertBaseURL(value.baseURL);
	assertProxyURL(value.proxyURL);
	assertApiKeyEnv(value.apiKeyEnv);
	assertAccounts(value.accounts);
	for (const [id, contextWindow] of Object.entries(value.modelContextWindows ?? {})) if (id.length === 0 || id.length > 512 || !Number.isSafeInteger(contextWindow) || contextWindow <= 0) throw new Error(`llm-opencode-go: modelContextWindows has an invalid entry for "${id.slice(0, 64)}"`);
	for (const [id, effort] of Object.entries(value.modelDefaultEffort ?? {})) if (id.length === 0 || id.length > 512 || typeof effort !== "string" || effort.length > 64 || /[\r\n\0]/.test(effort)) throw new Error(`llm-opencode-go: modelDefaultEffort has an invalid entry for "${id.slice(0, 64)}"`);
	if (value.retryPolicy !== void 0) resolveRetryPolicy(resolveGoRetryPolicyInput(value.retryPolicy), "llm-opencode-go.retryPolicy");
}
function installHostSettings(ctx) {
	installProfileMigrations(ctx);
	ctx.on("internal/config", (fiber, next) => {
		const value = next();
		if (fiber !== ctx.fiber) return value;
		const raw = isRecord(value) ? value : {};
		if (typeof raw.apiKeyEnv === "string") assertApiKeyEnv(raw.apiKeyEnv);
		validateGoConfig(PlainConfig(raw));
		let migrated = removeRetiredSettings(raw);
		if (typeof raw.baseURL === "string") {
			const nextBase = migrateGatewayBaseURL(raw.baseURL);
			if (nextBase !== raw.baseURL) migrated = {
				...migrated,
				baseURL: nextBase
			};
		}
		return migrated;
	});
}
// src/host/accounts/health.ts
const UNKNOWN = { state: "unknown" };
const MAX_TRACKED_REFS = 64;
const SEVERITY = {
	"rate-limit": 1,
	quota: 2,
	credential: 3
};
function credentialFingerprint(key) {
	return createHash("sha256").update(key.trim()).digest("hex");
}
function accountGateway(config) {
	return assertBaseURL(config.baseURL);
}
function mergeCooldown(current, next) {
	if (current === void 0) return next;
	return {
		until: Math.max(current.until, next.until),
		reason: SEVERITY[next.reason] > SEVERITY[current.reason] ? next.reason : current.reason
	};
}
var GoAccountHealth = class {
	load = new AccountLoadTracker();
	epoch = 0;
	versions = /* @__PURE__ */ new Map();
	credentials = /* @__PURE__ */ new Map();
	attemptedKeys = /* @__PURE__ */ new Map();
	rejections = /* @__PURE__ */ new Map();
	unboundRejections = /* @__PURE__ */ new Map();
	roster = /* @__PURE__ */ new Map();
	reconcile(settings) {
		const next = new Map(accountsOf(settings).map((account) => [account.apiKeyEnv, account.id]));
		const previous = this.roster;
		this.roster = next;
		for (const [ref, id] of previous) if (next.get(ref) !== id) this.forget(ref);
	}
	version(ref) {
		const current = this.versions.get(ref);
		if (current !== void 0) return current;
		const version = ++this.epoch;
		this.versions.set(ref, version);
		this.pruneVersions(ref);
		return version;
	}
	pruneVersions(preserve) {
		for (const ref of this.versions.keys()) {
			if (this.versions.size <= MAX_TRACKED_REFS) break;
			if (this.roster.has(ref) || ref === preserve) continue;
			const stale = this.fingerprints(ref);
			this.versions.delete(ref);
			this.credentials.delete(ref);
			this.attemptedKeys.delete(ref);
			this.unboundRejections.delete(ref);
			for (const fp of stale) this.release(fp);
		}
	}
	invalidate(ref) {
		this.load.invalidate(ref);
		this.versions.set(ref, ++this.epoch);
		this.unboundRejections.delete(ref);
		const previous = this.fingerprints(ref);
		if (this.credentials.get(ref)?.state === "configured") this.credentials.set(ref, { state: "configured" });
		this.attemptedKeys.delete(ref);
		for (const fp of previous) this.release(fp);
		this.pruneVersions(ref);
	}
	forget(ref, credentialChanged = true) {
		this.load.invalidate(ref);
		this.versions.set(ref, ++this.epoch);
		this.unboundRejections.delete(ref);
		const previous = this.fingerprints(ref);
		if (credentialChanged) {
			this.credentials.delete(ref);
			this.attemptedKeys.delete(ref);
			for (const fp of previous) this.release(fp);
		} else for (const fp of previous) this.rejections.delete(fp);
		this.pruneVersions(ref);
	}
	release(fingerprint) {
		for (const [ref, credential] of this.credentials) if (ref !== void 0 && credential.state === "configured" && credential.fingerprint === fingerprint) return;
		for (const candidate of this.attemptedKeys.values()) if (candidate === fingerprint) return;
		this.rejections.delete(fingerprint);
	}
	publish(ref, version, result) {
		if (this.versions.get(ref) !== version) return;
		const existing = this.credentials.get(ref);
		const previousConfigured = existing?.state === "configured" ? existing.fingerprint : void 0;
		const previousAttempted = this.attemptedKeys.get(ref);
		const next = typeof result === "string" ? { state: result } : {
			state: "configured",
			fingerprint: credentialFingerprint(result.key)
		};
		const nextFingerprint = next.state === "configured" ? next.fingerprint : void 0;
		if (next.state !== "unknown" && (previousConfigured !== void 0 && previousConfigured !== nextFingerprint || previousAttempted !== void 0 && previousAttempted !== nextFingerprint)) {
			this.load.invalidate(ref);
			this.versions.set(ref, ++this.epoch);
			this.credentials.delete(ref);
			this.attemptedKeys.delete(ref);
			this.unboundRejections.delete(ref);
			if (previousConfigured !== void 0 && previousConfigured !== nextFingerprint) this.release(previousConfigured);
			if (previousAttempted !== void 0 && previousAttempted !== nextFingerprint && previousAttempted !== previousConfigured) this.release(previousAttempted);
		}
		this.credentials.set(ref, next);
		if (next.state !== "unknown") this.attemptedKeys.delete(ref);
		if (next.state === "configured" && next.fingerprint !== void 0) this.adopt(ref, next.fingerprint);
	}
	hasKey(ref, key) {
		return this.fingerprint(ref) === credentialFingerprint(key);
	}
	fingerprint(ref) {
		const attempted = this.attemptedKeys.get(ref);
		if (attempted !== void 0) return attempted;
		const credential = this.credentials.get(ref);
		return credential?.state === "configured" ? credential.fingerprint : void 0;
	}
	fingerprints(ref) {
		const seen = /* @__PURE__ */ new Set();
		const attempted = this.attemptedKeys.get(ref);
		if (attempted !== void 0) seen.add(attempted);
		const credential = this.credentials.get(ref);
		if (credential?.state === "configured" && credential.fingerprint !== void 0) seen.add(credential.fingerprint);
		return [...seen];
	}
	adopt(ref, fingerprint) {
		const pending = this.unboundRejections.get(ref);
		if (pending === void 0) return;
		this.unboundRejections.delete(ref);
		const now = Date.now();
		const gateways = this.rejections.get(fingerprint) ?? /* @__PURE__ */ new Map();
		for (const [gateway, cooldown] of pending) {
			if (cooldown.until <= now) continue;
			const existing = gateways.get(gateway);
			gateways.set(gateway, mergeCooldown(existing && existing.until > now ? existing : void 0, cooldown));
		}
		if (gateways.size > 0) this.rejections.set(fingerprint, gateways);
	}
	noteAttemptKey(ref, version, fingerprint) {
		if (this.versions.get(ref) !== version) return;
		this.attemptedKeys.set(ref, fingerprint);
		this.adopt(ref, fingerprint);
	}
	credentialState(ref) {
		return (this.credentials.get(ref) ?? UNKNOWN).state;
	}
	isCurrent(ref, version) {
		return this.versions.get(ref) === version;
	}
	pool(settings) {
		const list = accountsOf(settings);
		const enabled = new Set(enabledAccounts(settings).map((account) => account.apiKeyEnv));
		const canonical = /* @__PURE__ */ new Map();
		for (const preferConfigured of [true, false]) for (const account of list) {
			if (!enabled.has(account.apiKeyEnv)) continue;
			const ref = account.apiKeyEnv;
			if (this.credentialState(ref) === "configured" !== preferConfigured) continue;
			const fingerprint = this.fingerprint(ref);
			if (fingerprint !== void 0 && !canonical.has(fingerprint)) canonical.set(fingerprint, ref);
		}
		const eligibleRefs = [];
		return {
			accounts: list.map((account) => {
				const ref = account.apiKeyEnv;
				const state = this.credentialState(ref);
				const fingerprint = this.fingerprint(ref);
				const disabled = !enabled.has(ref);
				const duplicateOf = disabled || fingerprint === void 0 || canonical.get(fingerprint) === ref ? void 0 : canonical.get(fingerprint);
				if (!disabled && duplicateOf === void 0 && state === "configured") eligibleRefs.push(ref);
				return {
					ref,
					state,
					...duplicateOf === void 0 ? {} : { duplicateOf }
				};
			}),
			eligibleRefs,
			configuredCount: eligibleRefs.length,
			ready: eligibleRefs.length > 0
		};
	}
	canRoute(settings, ref) {
		const accounts = settings.accounts ?? [];
		if (accountModeOf(settings) === "single") return this.credentialState(ref) !== "unavailable" && accounts.some((account) => account.id === settings.singleAccountId && account.apiKeyEnv === ref);
		const index = accounts.findIndex((account) => account.apiKeyEnv === ref);
		if (index < 0 || accounts[index].enabled === false || this.credentialState(ref) === "unavailable") return false;
		const key = this.fingerprint(ref);
		if (!key) return true;
		const configured = this.credentialState(ref) === "configured";
		return !accounts.some((row, i) => {
			if (i === index || row.enabled === false || this.fingerprint(row.apiKeyEnv) !== key) return false;
			const otherConfigured = this.credentialState(row.apiKeyEnv) === "configured";
			return otherConfigured !== configured ? otherConfigured : i < index;
		});
	}
	candidates(settings, gateway, preferAllowance = true) {
		const refs = accountsOf(settings).map((account) => account.apiKeyEnv).filter((ref) => this.canRoute(settings, ref));
		return this.order(refs, gateway, Date.now(), preferAllowance);
	}
	order(refs, gateway, now = Date.now(), preferAllowance = true) {
		const tiers = [
			[],
			[],
			[],
			[]
		];
		for (const ref of refs) tiers[this.cooldown(ref, gateway, now) ? 3 : preferAllowance && this.load.exhausted(ref, now) ? 2 : this.credentialState(ref) === "unknown" ? 1 : 0].push(ref);
		return tiers.flatMap((group) => group.length ? this.load.order(group, now) : []);
	}
	cooldown(ref, gateway, now = Date.now(), fingerprint = this.fingerprint(ref)) {
		const key = fingerprint;
		const bound = key === void 0 ? void 0 : this.rejections.get(key)?.get(gateway);
		const pending = this.unboundRejections.get(ref)?.get(gateway);
		const active = (value) => value !== void 0 && value.until > now ? value : void 0;
		const current = active(bound);
		const fallback = active(pending);
		return current === void 0 ? fallback : fallback === void 0 ? current : mergeCooldown(current, fallback);
	}
	remember(ref, version, gateway, ttlMs, reason, fingerprint = this.fingerprint(ref), now = Date.now()) {
		if (this.versions.get(ref) !== version) return;
		this.pruneExpired(now);
		const next = {
			until: now + ttlMs,
			reason
		};
		if (fingerprint === void 0) {
			const gateways = this.unboundRejections.get(ref) ?? /* @__PURE__ */ new Map();
			gateways.set(gateway, mergeCooldown(gateways.get(gateway), next));
			this.unboundRejections.set(ref, gateways);
			return;
		}
		this.adopt(ref, fingerprint);
		const gateways = this.rejections.get(fingerprint) ?? /* @__PURE__ */ new Map();
		gateways.set(gateway, mergeCooldown(gateways.get(gateway), next));
		this.rejections.set(fingerprint, gateways);
	}
	pruneExpired(now) {
		for (const records of [this.rejections, this.unboundRejections]) for (const [key, gateways] of records) {
			for (const [url, { until }] of gateways) if (now >= until) gateways.delete(url);
			if (gateways.size === 0) records.delete(key);
		}
	}
};
// src/host/llm/failover.ts
function accountCandidates(config, session, eligible) {
	const preferred = session?.ref ?? eligible[0];
	return {
		preferred,
		roster: new Map(accountsOf(config).map((account) => [account.apiKeyEnv, account.id])),
		ordered: preferred === void 0 ? [] : [preferred, ...eligible.filter((ref) => ref !== preferred)]
	};
}
var GoAttemptSkipped = class extends Error {
	reason;
	constructor(reason) {
		super("OpenCode Go account became unavailable during preparation");
		this.reason = reason;
	}
};
function hasGoOutput(chunk) {
	return isTokenDelta(chunk) || chunk.type === "block-end" && (chunk.block.type !== "text" && chunk.block.type !== "reasoning" || Boolean(chunk.block.text));
}
function hasPositiveUsage(usage) {
	const { inputTokens, outputTokens, totalTokens, cacheReadTokens, cacheWriteTokens, reasoningTokens } = usage;
	return [
		inputTokens,
		outputTokens,
		totalTokens,
		cacheReadTokens,
		cacheWriteTokens,
		reasoningTokens
	].some((tokens) => (tokens ?? 0) > 0);
}
function accountFallback(outcome) {
	if (outcome.emitted || outcome.billed || outcome.aborted) return void 0;
	switch (outcome.failure.code) {
		case "RATE_LIMIT": return "rate-limit";
		case "QUOTA": return "quota";
		case "AUTH":
		case "MISSING_CREDENTIAL":
		case "INVALID_CREDENTIAL": return "credential";
		default: return;
	}
}
const REJECTED_KEY_TTL_MS = 3e5;
const DEFAULT_RATE_LIMIT_KEY_TTL_MS = 15e3;
const MIN_RATE_LIMIT_KEY_TTL_MS = 1e3;
function isGatewayKeyRejection(failure) {
	return [
		"INVALID_CREDENTIAL",
		"AUTH",
		"RATE_LIMIT",
		"QUOTA"
	].includes(failure.code);
}
function gatewayKeyRejectionTtlMs(failure) {
	if (!isGatewayKeyRejection(failure)) return void 0;
	if (failure.code === "RATE_LIMIT") {
		const raw = failure.providerRetryAfterMs;
		return Math.min(Math.max(typeof raw === "number" && Number.isFinite(raw) && raw > 0 ? Math.ceil(raw) : DEFAULT_RATE_LIMIT_KEY_TTL_MS, MIN_RATE_LIMIT_KEY_TTL_MS), REJECTED_KEY_TTL_MS);
	}
	return REJECTED_KEY_TTL_MS;
}
function cooldownFailure(cooldown, now) {
	const code = cooldown.reason === "rate-limit" ? "RATE_LIMIT" : cooldown.reason === "quota" ? "QUOTA" : "INVALID_CREDENTIAL";
	const message = cooldown.reason === "rate-limit" ? "OpenCode Go account was rate limited and is cooling down" : cooldown.reason === "quota" ? "OpenCode Go account quota is exhausted and cooling down" : "OpenCode Go credential was rejected and is cooling down";
	return new LlmError(message, code, cooldown.reason === "rate-limit" ? { providerRetryAfterMs: Math.max(1, cooldown.until - now) } : void 0);
}
function failureRank(code) {
	switch (code) {
		case "RATE_LIMIT": return 4;
		case "QUOTA": return 3;
		case "AUTH":
		case "INVALID_CREDENTIAL": return 2;
		case "MISSING_CREDENTIAL": return 1;
		default: return 0;
	}
}
function cooldownRank(cooldown) {
	return failureRank(cooldown.reason === "rate-limit" ? "RATE_LIMIT" : cooldown.reason === "quota" ? "QUOTA" : "INVALID_CREDENTIAL");
}
function failureOf(entry) {
	if ("error" in entry) return entry.error.failure;
	return entry.chunk.reason.kind === "error" ? entry.chunk.reason.failure : void 0;
}
function shouldReplace(rank, retryUntil, nextRank, nextRetry) {
	if (nextRank !== rank) return nextRank > rank;
	return rank === failureRank("RATE_LIMIT") && (nextRetry ?? 1e400) < (retryUntil ?? 1e400);
}
function preferFailure(current, next, now) {
	const failure = failureOf(next);
	const retryUntil = failure?.code === "RATE_LIMIT" ? now + (gatewayKeyRejectionTtlMs(failure) ?? DEFAULT_RATE_LIMIT_KEY_TTL_MS) : void 0;
	if (current && !shouldReplace(failureRank(failureOf(current)?.code), current.retryUntil, failureRank(failure?.code), retryUntil)) return current;
	return retryUntil === void 0 ? next : {
		...next,
		retryUntil
	};
}
function preferCooldown(current, next) {
	if (!current || !next) return current ?? next;
	const rank = cooldownRank(next) - cooldownRank(current);
	return rank > 0 || rank === 0 && next.until < current.until ? next : current;
}
function finalAccountFailure(attempt, cooldown, now) {
	if (cooldown && (!attempt || shouldReplace(failureRank(failureOf(attempt)?.code), attempt.retryUntil, cooldownRank(cooldown), cooldown.until))) return { error: cooldownFailure(cooldown, now) };
	return attempt ?? { error: new LlmError("OpenCode Go has no usable credential for this request", "MISSING_CREDENTIAL") };
}
function sameAccountEndpoint(current, snapshot, ref, accountId) {
	return accountGateway(current) === accountGateway(snapshot) && assertProxyURL(current.proxyURL) === assertProxyURL(snapshot.proxyURL) && accountsOf(current).some((account) => account.apiKeyEnv === ref && account.id === accountId);
}
function accountSettlement(call, result, trace, now) {
	const { generation, sessionAccount, routeSessionId } = call;
	return {
		...result,
		generation,
		notice: trace ? {
			...trace,
			toRef: result.ref,
			at: now
		} : void 0,
		...sessionAccount && routeSessionId ? {
			sessionId: routeSessionId,
			sessionRevision: sessionAccount.revision
		} : {}
	};
}
// src/host/llm/replay.ts
function record$1(value) {
	return !!value && typeof value === "object" && !Array.isArray(value);
}
function defineJsonProperty(target, key, value) {
	Object.defineProperty(target, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
}
function sanitizeJsonValue(value, ancestors) {
	if (value === null || typeof value === "boolean" || typeof value === "string") return value;
	if (typeof value === "number") {
		if (!Number.isFinite(value)) return null;
		return value === 0 ? 0 : value;
	}
	if (typeof value !== "object") return void 0;
	if (ancestors.has(value)) return void 0;
	if (Array.isArray(value)) {
		ancestors.add(value);
		try {
			const result = [];
			for (let index = 0; index < value.length; index++) {
				const item = sanitizeJsonValue(value[index], ancestors);
				result.push(item === void 0 ? null : item);
			}
			return result;
		} finally {
			ancestors.delete(value);
		}
	}
	const toJSON = value.toJSON;
	if (typeof toJSON === "function") {
		ancestors.add(value);
		try {
			const converted = toJSON.call(value);
			if (converted !== value) return sanitizeJsonValue(converted, ancestors);
		} catch {
			return;
		} finally {
			ancestors.delete(value);
		}
	}
	ancestors.add(value);
	try {
		const result = {};
		for (const [key, entry] of Object.entries(value)) {
			const sanitized = sanitizeJsonValue(entry, ancestors);
			if (sanitized !== void 0) defineJsonProperty(result, key, sanitized);
		}
		return result;
	} finally {
		ancestors.delete(value);
	}
}
function sanitizeReplayNative(native) {
	if (!record$1(native)) return void 0;
	const ancestors = /* @__PURE__ */ new Set([native]);
	const result = {};
	let hasEntries = false;
	for (const [provider, metadata] of Object.entries(native)) {
		if (!record$1(metadata)) continue;
		const sanitized = sanitizeJsonValue(metadata, ancestors);
		if (record$1(sanitized) && Object.keys(sanitized).length > 0) {
			defineJsonProperty(result, provider, sanitized);
			hasEntries = true;
		}
	}
	return hasEntries ? result : void 0;
}
var GeminiSegments = class {
	groups = [];
	collect(data) {
		if (!record$1(data) || !Array.isArray(data.candidates)) return;
		const parts = data.candidates[0]?.content?.parts;
		if (!Array.isArray(parts)) return;
		for (const [index, part] of parts.entries()) {
			if (!record$1(part) || typeof part.text !== "string") {
				this.groups.push({
					type: "tool-call",
					parts: []
				});
				continue;
			}
			const type = part.thought ? "reasoning" : "text";
			if (this.groups.at(-1)?.type !== type) this.groups.push({
				type,
				parts: []
			});
			const group = this.groups.at(-1).parts;
			const signature = typeof part.thoughtSignature === "string" ? part.thoughtSignature : void 0;
			const last = group.at(-1);
			if (index === 0 && last && (!signature || last.signature === signature || !last.signature && !part.text)) {
				last.length += part.text.length;
				if (signature !== void 0) last.signature ??= signature;
			} else group.push(signature === void 0 ? { length: part.text.length } : {
				length: part.text.length,
				signature
			});
		}
	}
	forBlock(index, type) {
		const group = this.groups[index];
		return group?.type === type && group.parts.length > 1 ? group.parts : void 0;
	}
};
function contentKey(content) {
	const parts = content.map((block) => {
		switch (block.type) {
			case "text":
			case "reasoning": return [block.type, block.text];
			case "tool-call": return [
				block.type,
				block.id,
				block.name,
				block.arguments
			];
			case "image": return [
				block.type,
				block.attachment.attachmentId,
				block.offloaded
			];
			default: return block;
		}
	});
	return createHash("sha256").update(JSON.stringify(parts)).digest("hex");
}
function contentChars(content) {
	let chars = 0;
	for (const block of content) switch (block.type) {
		case "text":
		case "reasoning":
			chars += block.text.length;
			break;
		case "tool-call":
			chars += block.name.length + block.arguments.length + block.id.length;
			break;
		case "image": chars += block.offloaded ? 0 : block.attachment.attachmentId.length;
	}
	return chars;
}
function contextBudget(options) {
	let chars = (options.system?.length ?? 0) + (JSON.stringify(options.tools)?.length ?? 0);
	let measured = 0;
	let measuredAt = 0;
	for (const message of options.messages) {
		chars += contentChars(message.content);
		if (message.role !== "assistant" || message.source.kind !== "model") continue;
		const replay = message.source.replayState;
		const response = record$1(replay) && record$1(replay.response) ? replay.response : void 0;
		if (response?.kind !== "opencode-ai" || response.version !== 1 || response.model !== options.model || response.provider !== options.provider || !record$1(response.usage)) continue;
		const anchoredAt = response.contextChars;
		if (typeof anchoredAt !== "number" || !Number.isFinite(anchoredAt) || anchoredAt < 0 || response.contentKey !== contentKey(message.content)) continue;
		const total = response.usage.totalTokens;
		if (typeof total === "number" && Number.isSafeInteger(total) && total > 0) {
			measured = total;
			measuredAt = anchoredAt;
		}
	}
	return {
		chars,
		tokens: Math.max(measured + Math.ceil((chars - measuredAt) / 4), Math.ceil(chars / 4))
	};
}
// src/host/llm/image-limits.ts
const MiB = 1048576;
const budgets = {
	websocket: {
		trigger: 25 * MiB,
		target: 15 * MiB
	},
	http: {
		trigger: 50 * MiB,
		target: 30 * MiB
	}
};
function retainedImages(sizes, transport, limits = {}) {
	const budget = budgets[transport];
	const maxCount = limits.count ?? 1e400;
	const targetCount = maxCount <= 1 ? maxCount : Math.floor(maxCount * .75);
	let cut = 0;
	let bytes = 0;
	for (let i = 0; i < sizes.length; i++) {
		bytes += sizes[i];
		const countTarget = i + 1 - cut > maxCount ? targetCount : 1e400;
		let byteTarget = bytes > budget.trigger ? budget.target : 1e400;
		if (limits.bytes && bytes > limits.bytes.trigger) byteTarget = Math.min(byteTarget, limits.bytes.target);
		while (bytes > byteTarget || i + 1 - cut > countTarget) bytes -= sizes[cut++];
	}
	return {
		cut,
		count: sizes.length - cut,
		bytes
	};
}
function imageCount(detail) {
	const text = detail.toLowerCase().replace(/\s+/g, " ");
	const scoped = /\b(?:new images?|turns?|messages?|conversations?|sessions?)\b/.test(text) || /\bper (?!request\b|prompt\b|image\b)/.test(text);
	const raw = /\b(?:at most|max(?:imum)?(?: of)?|limit of|may include) (one|\d+) (?:new )?images?\b(?! (?:pixels?|tokens?|bytes?))/.exec(text)?.[1] ?? /\b(?:max(?:imum)?(?: allowed)? (?:number of images|image count|images)|image count limit)(?: for model \S+)?(?: is| of)? *[:(]? *(\d+)\b/.exec(text)?.[1] ?? (scoped ? /\blimit of (\d+) per\b/.exec(text)?.[1] : void 0);
	const count = raw === "one" ? 1 : Number(raw);
	return {
		count: Number.isSafeInteger(count) && count > 0 ? count : void 0,
		scoped
	};
}
function remember(map, key, value) {
	map.delete(key);
	map.set(key, value);
	if (map.size > 512) map.delete(map.keys().next().value);
}
var ImageLimits = class {
	routes = /* @__PURE__ */ new Map();
	sessions = /* @__PURE__ */ new Map();
	clearSession(session) {
		this.sessions.delete(session);
	}
	forRequest(session, model, transport) {
		const key = JSON.stringify([
			model.baseURL,
			model.api,
			model.id,
			transport
		]);
		let routes;
		let pending = {};
		let scopedCount;
		const inferred = () => {
			const local = this.sessions.get(session)?.get(key);
			const count = Math.min(local?.count ?? 1e400, pending.count ?? 1e400);
			const bytes = pending.bytes && pending.bytes.trigger < (local?.bytes?.trigger ?? 1e400) ? pending.bytes : local?.bytes;
			return {
				count: Number.isFinite(count) ? count : void 0,
				bytes
			};
		};
		const bounds = () => {
			const local = inferred();
			const count = Math.min(this.routes.get(key) ?? 1e400, local.count ?? 1e400, scopedCount ?? 1e400);
			return {
				count: Number.isFinite(count) ? count : void 0,
				bytes: local.bytes
			};
		};
		const stage = (change) => {
			if (!routes) {
				routes = this.sessions.get(session) ?? /* @__PURE__ */ new Map();
				remember(this.sessions, session, routes);
			}
			pending = {
				...pending,
				...change
			};
		};
		const commit = () => {
			scopedCount = void 0;
			if (routes && routes === this.sessions.get(session)) remember(routes, key, inferred());
			routes = void 0;
			pending = {};
		};
		const recover = (failure, sent) => {
			if (!sent.count) return false;
			const previous = bounds();
			if (failure.kind === "bytes") {
				if (!sent.bytes) return false;
				const trigger = Math.min(previous.bytes?.trigger ?? 1e400, sent.bytes) - 1;
				if (trigger < 0) return false;
				stage({ bytes: {
					trigger,
					target: Math.floor(trigger / 2)
				} });
				return true;
			}
			if (/\b(?:too_many_)?(?:pdfs?|videos?|audios?)\b/i.test(failure.detail) && !/images?/i.test(failure.detail)) return false;
			const { count: max, scoped } = imageCount(failure.detail);
			const prev = previous.count ?? 1e400;
			if (prev < sent.count && (max === void 0 || max >= prev)) return true;
			if (max !== void 0 && max < sent.count && max < prev) {
				if (scoped) scopedCount = max;
				else remember(this.routes, key, max);
				return true;
			}
			if (sent.count <= 1) return false;
			const reduced = Math.floor(sent.count / 2);
			if (scoped) scopedCount = reduced;
			else stage({ count: reduced });
			return true;
		};
		return {
			transport,
			bounds,
			recover,
			commit
		};
	}
};
// src/host/llm/images.ts
function imageContextForRequest(messages, model, processor, limits, access) {
	if (!messages.some((message) => contentHasImage(message.content))) return void 0;
	if (!model.input.includes("image")) throw new LlmError(`opencode-go model "${model.id}" does not support image input`, "UNSUPPORTED_CONTENT");
	const store = access?.resolveAttachments();
	if (!access || !store) throw new LlmError("llm-opencode-go image input requires the durable attachment service", "UNSUPPORTED_CONTENT");
	return {
		attachments: store,
		resolveImageAccess: (ref) => access.resolveImageAccess(store, ref),
		processor,
		limits,
		retryCache: {},
		...model.imageMediaTypes === void 0 ? {} : { allowedMediaTypes: model.imageMediaTypes }
	};
}
async function prepareRequestImages(messages, images, signal) {
	const orderedRefs = uniqueRequestImageRefs(messages);
	const versions = /* @__PURE__ */ new Map();
	const cancelled = new AbortController();
	const preparationSignal = signal ? AbortSignal.any([signal, cancelled.signal]) : cancelled.signal;
	let next = 0;
	let failed = false;
	let failure;
	const worker = async () => {
		try {
			while (next < orderedRefs.length) {
				preparationSignal.throwIfAborted();
				const ref = orderedRefs[next++];
				const { data } = await waitWithSignal(() => images.attachments.readImage(ref, preparationSignal), preparationSignal);
				const image = {
					data,
					mediaType: ref.mediaType,
					width: ref.width,
					height: ref.height
				};
				preparationSignal.throwIfAborted();
				versions.set(ref.attachmentId, images.processor ? await images.processor.normalize(image, preparationSignal, images.allowedMediaTypes) : image);
			}
		} catch (error) {
			if (!failed) {
				failed = true;
				failure = error;
				cancelled.abort(error);
			}
		}
	};
	await Promise.all(Array.from({ length: Math.min(4, orderedRefs.length) }, worker));
	if (failed) throw failure;
	return versions;
}
async function prepareMessageImages(messages, images, signal) {
	const resolveImageAccess = images?.resolveImageAccess ?? (() => void 0);
	if (!images) {
		if (messages.some((message) => contentHasImage(message.content))) throw new LlmError("Image input requires attachment access", "UNSUPPORTED_CONTENT");
		return {
			exactMessages: messages,
			requestImages: /* @__PURE__ */ new Map(),
			resolveImageAccess
		};
	}
	const requestImages = images.retryCache?.versions ?? await prepareRequestImages(messages, images, signal);
	if (images.retryCache) images.retryCache.versions = requestImages;
	const sizes = [];
	for (const message of messages) for (const block of message.content) {
		if (block.type !== "image" || block.offloaded) continue;
		const image = requestImages.get(block.attachment.attachmentId);
		if (!image) {
			if (message.role === "tool") continue;
			throw new LlmError("Image could not be decoded or resized to fit the request.", "UNSUPPORTED_CONTENT");
		}
		const header = message.role === "tool" ? `data:${image.mediaType};base64,`.length : 0;
		sizes.push(4 * Math.ceil(image.data.byteLength / 3) + header);
	}
	const sent = images.sent = retainedImages(sizes, images.limits?.transport ?? "http", images.limits?.bounds());
	let position = 0;
	const projected = messages.map((message) => {
		if (!contentHasImage(message.content)) return message;
		const content = message.content.map((block) => {
			if (block.type !== "image" || block.offloaded) return block;
			if (!requestImages.get(block.attachment.attachmentId)) return {
				type: "text",
				text: "[Image omitted: could not decode or resize tool output.]"
			};
			if (position++ >= sent.cut) return block;
			return {
				type: "text",
				text: offloadedImageText(block.attachment, resolveImageAccess(block.attachment)) + " This image is no longer visible. Retrieve it again if needed. Do not infer its contents from memory."
			};
		});
		return {
			...message,
			content
		};
	});
	return {
		exactMessages: projectOffloadedImages(projected, (ref) => offloadedImageText(ref, resolveImageAccess(ref))),
		requestImages,
		resolveImageAccess
	};
}
// src/host/llm/conversion.ts
function parseArguments(raw) {
	try {
		const value = JSON.parse(raw);
		if (record$1(value)) return value;
	} catch {}
	return {};
}
function replayNative(api, native) {
	if (!native || api !== "compatible-responses" && api !== "responses") return native;
	const metadata = native["openai-compatible"] ?? native.openai;
	if (!metadata) return native;
	return {
		...native,
		openai: native.openai ?? metadata,
		"openai-compatible": native["openai-compatible"] ?? metadata
	};
}
function replayBlocks(message, api, options, warn) {
	const source = message.source;
	if (source.kind !== "model" || source.replayState === void 0) return [];
	const degrade = (reason) => {
		warn?.(reason);
		return [];
	};
	if (!record$1(source.replayState)) return degrade("Invalid replay envelope");
	const { response, blocks } = source.replayState;
	if (!record$1(response) || !Array.isArray(blocks)) return degrade("Invalid replay envelope");
	if (response.provider !== source.provider || response.model !== source.model) return degrade("Replay provider or model mismatch");
	if (source.model !== options.model || source.provider !== options.provider || response.api !== api) return [];
	if (response.kind !== "opencode-ai" || response.version !== 1) return degrade("Unsupported replay version");
	if (blocks.length !== message.content.length || !blocks.every((part, index) => record$1(part) && part.type === message.content[index]?.type && (part.segments === void 0 || Array.isArray(part.segments) && part.segments.every((piece) => record$1(piece) && typeof piece.length === "number" && Number.isSafeInteger(piece.length) && piece.length >= 0 && (piece.signature === void 0 || typeof piece.signature === "string"))) && (part.encrypted === void 0 || typeof part.encrypted === "string") && (part.native === void 0 || record$1(part.native) && Object.values(part.native).every(record$1)))) return degrade("Replay blocks do not match assistant content");
	if (response.contentKey !== contentKey(message.content)) return degrade("Edited assistant content");
	return blocks;
}
function replayState(message, api, model, provider, segments, inputChars, output, usage) {
	return {
		response: {
			kind: "opencode-ai",
			version: 1,
			api,
			model,
			provider,
			contentKey: contentKey(output),
			...usage?.totalTokens && inputChars !== void 0 ? {
				usage: {
					input: usage.inputTokens,
					output: usage.outputTokens,
					cacheRead: usage.cacheReadTokens ?? 0,
					cacheWrite: usage.cacheWriteTokens ?? 0,
					totalTokens: usage.totalTokens
				},
				contextChars: inputChars + contentChars(output)
			} : {}
		},
		blocks: message.content.map((part, index) => {
			const partSegments = segments.forBlock(index, part.type);
			const native = "native" in part ? sanitizeReplayNative(part.native) : void 0;
			return {
				type: part.type,
				...partSegments && { segments: partSegments },
				...native && { native },
				...part.type === "reasoning" && part.encrypted !== void 0 && { encrypted: part.encrypted }
			};
		})
	};
}
function assertSupportedHistory(messages) {
	for (const message of messages) {
		if (message.role === "developer") throw new LlmError("Developer messages are not supported yet", "UNSUPPORTED_CONTENT");
		if (![
			"system",
			"user",
			"assistant",
			"tool"
		].includes(message.role)) throw new LlmError(`Unsupported message role: ${message.role}`, "UNSUPPORTED_CONTENT");
		if (message.content.some((block) => block.type === "tool-addition" || block.type === "tool-removal")) throw new LlmError("Tool-change blocks require developer role", "UNSUPPORTED_CONTENT");
		if (message.role !== "user" && message.role !== "tool" && contentHasImage(message.content)) throw new LlmError(`OpenCode cannot represent an image in an in-history ${message.role} message`, "UNSUPPORTED_CONTENT");
	}
}
function userContent(blocks, requestImages, resolveImageAccess) {
	if (!contentHasImage(blocks)) return extractTextContent(blocks);
	const content = [];
	for (const block of blocks) switch (block.type) {
		case "text":
			if (block.text.length > 0) content.push({
				type: "text",
				text: block.text
			});
			break;
		case "image": {
			const version = requestImages.get(block.attachment.attachmentId);
			content.push({
				type: "text",
				text: requestImageHandleText(block.attachment, version, resolveImageAccess(block.attachment))
			});
			content.push({
				type: "media",
				media: Media.bytes(version.data, version.mediaType)
			});
			break;
		}
	}
	return content;
}
function systemText(content) {
	return extractTextContent(content, {
		separator: "\n\n",
		trim: true
	});
}
function splitSystemPrompt(options) {
	if (options.system !== void 0) return {
		systemPrompt: options.system,
		messages: options.messages
	};
	const [first, ...rest] = options.messages;
	if (first?.role !== "system") return {
		systemPrompt: void 0,
		messages: options.messages
	};
	const text = systemText(first.content);
	return {
		systemPrompt: text.length > 0 ? text : void 0,
		messages: rest
	};
}
async function toContext(options, api, images, warn) {
	if (options.tools?.some((tool) => tool.deferLoading === true)) throw new LlmError("Deferred tool loading is not supported yet", "UNSUPPORTED_CONTENT");
	assertSupportedHistory(options.messages);
	const split = splitSystemPrompt(options);
	const { exactMessages, requestImages, resolveImageAccess } = await prepareMessageImages(split.messages, images, options.signal);
	const messages = [];
	const toolNames = /* @__PURE__ */ new Map();
	for (const message of exactMessages) {
		if (message.role === "system") {
			const text = systemText(message.content);
			if (text) messages.push(Message.user(text));
			continue;
		}
		if (message.role === "assistant") {
			const metadata = replayBlocks(message, api, options, warn);
			const parts = [];
			message.content.forEach((block, index) => {
				const { native: rawNative, encrypted, segments } = metadata[index] ?? {};
				const native = replayNative(api, rawNative);
				if (api === "generate-content" && segments && (block.type === "text" || block.type === "reasoning") && segments.reduce((n, part) => n + part.length, 0) === block.text.length) {
					let start = 0;
					for (const { length, signature } of segments) {
						parts.push({
							type: block.type,
							text: block.text.slice(start, start + length),
							native: signature ? { google: { thoughtSignature: signature } } : void 0
						});
						start += length;
					}
					return;
				}
				switch (block.type) {
					case "text":
						parts.push({
							type: "text",
							text: block.text,
							native
						});
						break;
					case "reasoning":
						parts.push({
							type: "reasoning",
							text: block.text,
							native,
							encrypted
						});
						break;
					case "tool-call":
						toolNames.set(block.id, block.name);
						parts.push({
							type: "tool-call",
							name: block.name,
							id: block.id,
							input: parseArguments(block.arguments),
							native
						});
				}
			});
			if (parts.length) messages.push(Message.assistant(parts));
			continue;
		}
		const content = userContent(message.content, requestImages, resolveImageAccess);
		if (message.role === "tool") {
			const args = {
				id: message.toolCallId,
				name: toolNames.get(message.toolCallId) ?? "unknown"
			};
			messages.push(typeof content === "string" ? Message.tool({
				...args,
				resultType: message.isError ? "error" : "text",
				result: content || "(no output)"
			}) : Message.tool({
				...args,
				resultType: "content",
				result: content.map((part) => part.type === "text" ? part : {
					type: "file",
					mime: part.media.mediaType,
					uri: part.media.inline().dataUrl
				})
			}));
		} else messages.push(Message.user(content));
	}
	const tools = options.tools?.map(({ name, description, parameters }) => tool({
		name,
		description,
		input: parameters
	}));
	return {
		system: split.systemPrompt,
		messages,
		tools
	};
}
function mapUsage(usage) {
	const read = usage.cacheReadInputTokens ?? 0;
	const write = usage.cacheWriteInputTokens ?? 0;
	return {
		inputTokens: usage.nonCachedInputTokens ?? Math.max(0, (usage.inputTokens ?? 0) - read - write),
		outputTokens: usage.outputTokens ?? 0,
		totalTokens: usage.totalTokens ?? (usage.inputTokens ?? 0) + (usage.outputTokens ?? 0),
		...read && { cacheReadTokens: read },
		...write && { cacheWriteTokens: write },
		...usage.reasoningTokens && { reasoningTokens: usage.reasoningTokens }
	};
}
const MIN_ANSWER_ALLOWANCE = 1024;
function mapStopReason(event, model, contextWindow, reservedMaxTokens) {
	switch (event.reason) {
		case "stop":
			if (!event.message?.content.length) return {
				kind: "error",
				failure: {
					message: `model "${model}" returned a completed response with no content`,
					code: EMPTY_RESPONSE_CODE
				}
			};
			return { kind: "stop" };
		case "length":
			if (!event.message?.content.length) return {
				kind: "error",
				failure: {
					message: reservedMaxTokens !== void 0 && (reservedMaxTokens <= MIN_ANSWER_ALLOWANCE || (event.usage?.outputTokens ?? 0) >= reservedMaxTokens) ? `model "${model}" produced no content at its ${reservedMaxTokens}-token output allowance. Retry with a larger output allowance` : `model "${model}" produced no content at the output cap${contextWindow === void 0 ? "" : ` in a ${contextWindow}-token window`}. The prompt may leave too little room for an answer. Compact the context (/compact), then retry`,
					code: "INVALID_REQUEST"
				}
			};
			return { kind: "max-tokens" };
		case "tool-calls": return { kind: "tool-calls" };
		case "content-filter": return {
			kind: "error",
			failure: {
				code: "CONTENT_REFUSED",
				message: `model "${model}" refused to complete the request due to content filtering`
			}
		};
		default: return {
			kind: "error",
			failure: {
				code: "AI_ERROR",
				message: "OpenCode stream ended with " + event.reason
			}
		};
	}
}
async function* toStreamChunks(events, api, diagnostics) {
	const { model, provider, signal, contextWindow, reservedMaxTokens, inputChars } = diagnostics;
	const segments = new GeminiSegments();
	const output = [];
	const active = /* @__PURE__ */ new Map();
	const started = (key, event) => {
		const part = active.get(key);
		if (!part) throw LlmError.fromFailure({
			code: "STREAM_PROTOCOL_ERROR",
			message: `OpenCode stream received ${event} without its start event`
		});
		return part;
	};
	let next = 0;
	let invalidToolName;
	try {
		for await (const event of events) switch (event.type) {
			case "raw":
				segments.collect(event.data);
				break;
			case "text-start":
			case "reasoning-start":
			case "tool-input-start": {
				const blockType = event.type === "text-start" ? "text" : event.type === "reasoning-start" ? "reasoning" : "tool-call";
				const index = next++;
				active.set(blockType + event.id, {
					index,
					text: ""
				});
				yield {
					type: "block-start",
					index,
					blockType
				};
				if (event.type === "tool-input-start") yield {
					type: "tool-call-delta",
					index,
					id: brandString(event.id),
					name: event.name,
					argumentsDelta: ""
				};
				break;
			}
			case "text-delta":
			case "reasoning-delta":
			case "text-end":
			case "reasoning-end": {
				const type = event.type === "text-delta" || event.type === "text-end" ? "text" : "reasoning";
				const key = type + event.id;
				const part = started(key, event.type);
				if (event.type === "text-end" || event.type === "reasoning-end") {
					active.delete(key);
					const block = output[part.index] = {
						type,
						text: event.text ?? part.text
					};
					yield {
						type: "block-end",
						index: part.index,
						block
					};
				} else {
					part.text += event.text;
					yield {
						type: event.type,
						index: part.index,
						text: event.text
					};
				}
				break;
			}
			case "tool-input-delta": {
				const part = started("tool-call" + event.id, event.type);
				part.text += event.text;
				yield {
					type: "tool-call-delta",
					index: part.index,
					id: brandString(event.id),
					argumentsDelta: event.text
				};
				break;
			}
			case "tool-call": {
				const part = active.get("tool-call" + event.id);
				active.delete("tool-call" + event.id);
				const index = part?.index ?? next++;
				const id = brandString(event.id);
				const args = JSON.stringify(event.input) ?? "{}";
				if (!part) yield {
					type: "block-start",
					index,
					blockType: "tool-call"
				};
				if (!part?.text) yield {
					type: "tool-call-delta",
					index,
					id,
					name: event.name,
					argumentsDelta: args
				};
				yield {
					type: "block-end",
					index,
					block: output[index] = {
						type: "tool-call",
						id,
						name: event.name,
						arguments: args
					}
				};
				break;
			}
			case "tool-input-error":
				active.delete("tool-call" + event.id);
				invalidToolName ??= event.name;
				break;
			case "finish": {
				const reason = invalidToolName !== void 0 ? {
					kind: "error",
					failure: {
						code: "INVALID_TOOL_ARGUMENTS",
						message: `model "${model}" emitted invalid JSON arguments for tool "${invalidToolName}"`
					}
				} : mapStopReason(event, model, contextWindow, reservedMaxTokens);
				if (reason.kind === "error") reason.failure = gatewayFailure(diagnostics, LlmError.fromFailure(reason.failure));
				const usage = event.usage && mapUsage(event.usage);
				if (usage && (reason.kind !== "error" || hasPositiveUsage(usage))) yield {
					type: "usage",
					usage
				};
				yield {
					type: "finish",
					reason,
					...invalidToolName === void 0 && event.message && { replayState: replayState(event.message, api, model, provider, segments, inputChars, output, usage) }
				};
				return;
			}
		}
		throw new LlmError("OpenCode stream ended without finish", "STREAM_CLOSED");
	} catch (error) {
		signal?.throwIfAborted();
		yield {
			type: "finish",
			reason: {
				kind: "error",
				failure: gatewayFailure(diagnostics, error)
			}
		};
	}
}
// src/host/llm/image-processor.ts
var ImageProcessor = class {
	worker;
	tail = Promise.resolve();
	disposed = false;
	cache = /* @__PURE__ */ new Map();
	bytes = 0;
	async normalize(input, signal, allowedMediaTypes) {
		signal.throwIfAborted();
		const mediaType = input.mediaType.toLowerCase();
		const supported = !allowedMediaTypes || allowedMediaTypes.includes(mediaType);
		const allowPng = !allowedMediaTypes || allowedMediaTypes.includes("image/png");
		const allowJpeg = !allowedMediaTypes || allowedMediaTypes.includes("image/jpeg");
		if (supported && fits(input) && (mediaType !== "image/png" || !allowJpeg || input.data.byteLength <= 294912 || input.width * input.height <= 65536)) return input;
		const key = createHash("sha256").update(mediaType).update("\0").update(`${supported ? 1 : 0}${allowPng ? 1 : 0}${allowJpeg ? 1 : 0}`).update("\0").update(input.data).digest("hex");
		const task = this.tail.then(async () => {
			signal.throwIfAborted();
			if (this.disposed) throw new Error("Image processor disposed");
			if (this.cache.has(key)) return this.cache.get(key) ?? input;
			const result = await this.encode(input, signal, {
				forceTranscode: !supported,
				allowPng,
				allowJpeg
			});
			if (result === null) return null;
			this.cache.set(key, result);
			this.bytes += result?.data.byteLength ?? 0;
			while (this.bytes > 33554432 || this.cache.size > 512) {
				const oldest = this.cache.keys().next().value;
				this.bytes -= this.cache.get(oldest)?.data.byteLength ?? 0;
				this.cache.delete(oldest);
			}
			return result ?? input;
		});
		this.tail = task.then(() => {}, () => {});
		return task;
	}
	async encode(input, signal, options) {
		const file = import.meta.url.endsWith(".ts") ? "./image-worker.ts" : "./image-worker.js";
		const worker = this.worker ??= new Worker(new URL(file, import.meta.url), { execArgv: [] });
		worker.ref();
		const job = Promise.withResolvers();
		const exit = () => job.reject(/* @__PURE__ */ new Error("Image worker stopped"));
		const cancel = () => job.reject(signal.reason);
		signal.addEventListener("abort", cancel, { once: true });
		worker.once("message", job.resolve).once("error", job.reject).once("exit", exit);
		try {
			worker.postMessage({
				data: input.data,
				mediaType: input.mediaType,
				width: input.width,
				height: input.height,
				forceTranscode: options.forceTranscode,
				allowPng: options.allowPng,
				allowJpeg: options.allowJpeg
			});
			return await job.promise;
		} catch (error) {
			this.worker = void 0;
			await worker.terminate();
			throw error;
		} finally {
			signal.removeEventListener("abort", cancel);
			worker.off("message", job.resolve).off("error", job.reject).off("exit", exit).unref();
		}
	}
	async dispose() {
		this.disposed = true;
		await this.worker?.terminate();
		this.cache.clear();
		this.bytes = 0;
	}
};
// src/host/llm/directory.ts
const PROTOCOLS = [
	"chat-completions",
	"responses",
	"compatible-responses",
	"messages",
	"generate-content",
	"interactions"
];
function object(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
function record(value) {
	return object(value) ?? {};
}
function positiveInteger(value, field) {
	if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0) throw new Error(`missing or invalid ${field}`);
	return value;
}
function modelBaseURL(api, baseURL, declared) {
	const base = assertBaseURL(baseURL);
	if (base !== "https://opencode.ai/inference/go/v1") return base;
	if (declared !== void 0) {
		if (typeof declared !== "string") throw new Error("invalid protocol endpoint");
		const endpoint = assertBaseURL(declared);
		if (new URL(endpoint).origin !== new URL(base).origin) throw new Error("protocol endpoint must match the official OpenCode Go HTTPS origin");
		return endpoint;
	}
	return new URL(api === "messages" ? "anthropic/v1" : api === "generate-content" || api === "interactions" ? "google/v1beta" : "openai/v1", base).href;
}
function readEndpoint(data, baseURL) {
	const entries = record(data.api);
	const supported = (name) => typeof name === "string" && PROTOCOLS.some((protocol) => protocol === name) && object(entries[name]) !== void 0;
	const protocol = supported(data.recommended_api) ? data.recommended_api : Object.keys(entries).find(supported);
	if (!protocol) throw new Error("missing or unsupported model protocol");
	const endpoint = record(entries[protocol]);
	const sdk = record(endpoint.sdk).opencodeai;
	const api = protocol === "responses" && sdk === "@opencode/ai/providers/openai-compatible/responses" ? "compatible-responses" : protocol;
	const modelCaps = record(data.capabilities);
	const apiCaps = record(endpoint.capabilities);
	const reasoning = {
		...record(modelCaps.reasoning),
		...record(apiCaps.reasoning)
	};
	const efforts = reasoning.supported === true && Array.isArray(reasoning.effort) ? [...new Set(reasoning.effort.filter((id) => typeof id === "string" && id.trim().length > 0))] : [];
	const flash = baseURL === "https://opencode.ai/inference/go/v1" && data.id === "deepseek-v4.1-flash";
	const chatToggle = api === "chat-completions" && reasoning.toggle === true && !efforts.includes("none");
	const messagesToggle = api === "messages" && reasoning.toggle === true;
	const disableThinking = reasoning.supported === true && (messagesToggle || chatToggle || api === "chat-completions" && flash);
	if (disableThinking && !efforts.includes("off")) efforts.unshift("off");
	const { min, max } = record(reasoning.budget);
	const mandatoryBudget = reasoning.supported === true && reasoning.toggle !== true && !efforts.length && (api === "messages" || api === "generate-content" || api === "chat-completions" && data.family === "qwen") && typeof min === "number" && Number.isSafeInteger(min) && min > 0 && typeof max === "number" && Number.isSafeInteger(max) && max >= min;
	const temperature = apiCaps.temperature ?? modelCaps.temperature;
	const field = record(endpoint.compatibility).reasoning_field ?? record(data.compatibility).reasoning_field;
	return {
		api,
		endpoint,
		efforts,
		...disableThinking ? { disableThinking } : {},
		...mandatoryBudget ? { titleThinkingBudget: min } : {},
		...typeof temperature === "boolean" ? { temperature } : {},
		...api === "chat-completions" && typeof field === "string" && field ? { reasoningField: field } : {}
	};
}
function listingRows(body) {
	const data = record(body).data;
	if (!Array.isArray(data)) throw new Error("the model listing has no \"data\" array");
	const rows = [];
	const invalid = [];
	for (const [index, entry] of data.entries()) {
		const row = record(entry);
		if (typeof row.id === "string" && row.id.trim().length > 0) rows.push(row);
		else invalid.push(index + 1);
	}
	if (data.length > 0 && rows.length === 0) throw new Error("the nonempty model listing has no valid model ids");
	return {
		rows,
		warning: invalid.length === 0 ? void 0 : `Model listing ignored ${invalid.length} of ${data.length} rows with invalid model ids (rows ${invalid.slice(0, 8).join(", ")}${invalid.length > 8 ? ", …" : ""}); the listing may be incomplete`
	};
}
function readImageMediaTypes(rawInput) {
	if (!Array.isArray(rawInput)) return void 0;
	const normalized = rawInput.filter((item) => typeof item === "string").map((item) => item.trim().toLowerCase().split(";")[0].trim()).filter((item) => item.length > 0);
	if (normalized.includes("image") || normalized.includes("image/*")) return void 0;
	const mediaTypes = [...new Set(normalized.filter((item) => item.startsWith("image/")).map((item) => item === "image/jpg" ? "image/jpeg" : item))];
	return mediaTypes.length > 0 ? mediaTypes : void 0;
}
function readModelDirectory(body, baseURL) {
	const models = /* @__PURE__ */ new Map();
	const details = /* @__PURE__ */ new Map();
	const errors = /* @__PURE__ */ new Map();
	const { rows, warning } = listingRows(body);
	for (const data of rows) {
		if (data.type !== "chat") continue;
		const id = data.id;
		const pricing = readModelCost(data.cost);
		if (details.has(id)) continue;
		const rawInput = record(data.modalities).input;
		const input = normalizeInputModalities(rawInput);
		const imageMediaTypes = readImageMediaTypes(rawInput);
		const goMonthlyUsage = parseGoMonthlyUsage(record(record(data.go).monthly_usage).go);
		details.set(id, {
			deprecated: data.status === "deprecated" || data.deprecated === true,
			...validReleaseDate(data.release_date) ? { releaseDate: data.release_date } : {},
			...input === void 0 ? {} : { inputModalities: input },
			...goMonthlyUsage === void 0 ? {} : { goMonthlyUsage },
			...pricing?.multipliers?.length ? { pricingMultipliers: pricing.multipliers } : {}
		});
		try {
			const { endpoint, ...route } = readEndpoint(data, baseURL);
			if (!input?.includes("text")) throw new Error("missing text input modality");
			models.set(id, {
				id,
				name: typeof data.name === "string" && data.name.length > 0 ? data.name : id,
				...route,
				baseURL: modelBaseURL(route.api, baseURL, endpoint.base_url),
				input: input.filter((modality) => modality === "text" || modality === "image"),
				...imageMediaTypes === void 0 ? {} : { imageMediaTypes },
				contextWindow: positiveInteger(record(data.limit).context, "context limit"),
				maxTokens: positiveInteger(record(data.limit).output, "output limit"),
				...pricing && (pricing.free || !isFreePrice(pricing.cost)) ? { price: {
					...pricing.cost,
					...pricing.multipliers === void 0 ? {} : { multipliers: true }
				} } : {}
			});
		} catch (error) {
			errors.set(id, error instanceof Error ? error.message : String(error));
		}
	}
	return {
		models,
		details,
		errors,
		...warning === void 0 ? {} : { warning }
	};
}
// src/host/llm/inference.ts
const IDLE_MS = 6e5;
const ROTATE_MS = 27e5;
const MAX_WS_MESSAGE_BYTES = 33554432;
const HEARTBEAT_MS = 25e3;
const MAX_MISSED_IDLE_PONGS = 2;
const ERROR_CLOSE_GRACE_MS = 100;
const CIRCUIT_BREAKER_MS = 12e4;
var TransportTiming = class {
	start = performance.now();
	marks = {};
	wsFrameBytes;
	wsSentBytes = 0;
	wsIncremental;
	wsCloseCode;
	wsFrames;
	wsLastEvent;
	wsFallback;
	wsFullRetry;
	wsCircuitOpen;
	httpBytes;
	imageRecoveries;
	elapsed() {
		return Math.round(performance.now() - this.start);
	}
	mark(stage) {
		this.marks[stage] ??= this.elapsed();
	}
};
const pongHandlers = /* @__PURE__ */ new WeakMap();
let pongSubscribed = false;
function watchPong(socket, onPong) {
	if (!pongSubscribed) {
		pongSubscribed = true;
		subscribe("undici:websocket:pong", (message) => {
			if (record$1(message) && message.websocket && typeof message.websocket === "object") pongHandlers.get(message.websocket)?.();
		});
	}
	pongHandlers.set(socket, onPong);
	return () => {
		pongHandlers.delete(socket);
	};
}
function connectSocket(handshake, transport, proxy, signal, options = {}) {
	return new Promise((resolve, reject) => {
		signal.throwIfAborted();
		const socket = new WebSocket(handshake.url, {
			headers: { ...handshake.headers },
			dispatcher: transport.dispatcherFor(proxy)
		});
		socket.binaryType = "arraybuffer";
		let opened = false;
		let ended = false;
		let peerCloseCode;
		let socketFailed = false;
		let endReceive;
		let closeGraceTimer;
		let heartbeatTimer;
		let unwatchPong;
		let seenPong = false;
		let missedIdlePongs = 0;
		const heartbeatMs = options.heartbeatMs ?? HEARTBEAT_MS;
		const errorCloseGraceMs = options.errorCloseGraceMs ?? ERROR_CLOSE_GRACE_MS;
		const stopTimers = () => {
			if (closeGraceTimer !== void 0) {
				clearTimeout(closeGraceTimer);
				closeGraceTimer = void 0;
			}
			if (heartbeatTimer !== void 0) {
				clearInterval(heartbeatTimer);
				heartbeatTimer = void 0;
			}
			unwatchPong?.();
			unwatchPong = void 0;
		};
		const finish = (code, failed = false) => {
			if (ended) return;
			ended = true;
			if (code !== void 0) peerCloseCode = code;
			if (failed) socketFailed = true;
			stopTimers();
			signal.removeEventListener("abort", onAbort);
			endReceive?.();
			endReceive = void 0;
			if (!opened) reject(/* @__PURE__ */ new Error("WebSocket handshake failed"));
			if (socket.readyState < WebSocket.CLOSING) try {
				socket.close();
			} catch {}
		};
		const close = () => finish();
		const onAbort = () => finish();
		signal.addEventListener("abort", onAbort, { once: true });
		const messages = new ReadableStream({
			start(controller) {
				endReceive = () => controller.close();
				socket.addEventListener("message", ({ data }) => {
					missedIdlePongs = 0;
					if (!ended) controller.enqueue(typeof data === "string" ? data : new Uint8Array(data));
				});
				socket.addEventListener("error", () => {
					if (ended) return;
					socketFailed = true;
					if (!opened) {
						finish(void 0, true);
						return;
					}
					if (closeGraceTimer === void 0) {
						closeGraceTimer = setTimeout(() => finish(void 0, true), errorCloseGraceMs);
						closeGraceTimer.unref();
					}
				});
				socket.addEventListener("close", ({ code }) => {
					finish(code);
				});
			},
			cancel() {
				endReceive = void 0;
				close();
			}
		});
		async function* receive() {
			yield* messages;
			if (peerCloseCode !== void 0) throw new AIError({ reason: new AIError.Network({
				message: `WebSocket closed with code ${peerCloseCode}`,
				code: String(peerCloseCode),
				transport: "websocket",
				operation: "read",
				phase: "close"
			}) });
			if (socketFailed) throw new AIError({ reason: new AIError.Network({
				message: "WebSocket connection failed",
				code: "connection-error",
				transport: "websocket",
				operation: "read",
				phase: "receive"
			}) });
		}
		socket.addEventListener("open", () => {
			opened = true;
			if (ended) return;
			if (heartbeatMs > 0) {
				unwatchPong = watchPong(socket, () => {
					seenPong = true;
					missedIdlePongs = 0;
				});
				heartbeatTimer = setInterval(() => {
					if (ended || socket.readyState !== WebSocket.OPEN) return;
					if (!(options.isActive?.() === true)) {
						if (seenPong && missedIdlePongs >= MAX_MISSED_IDLE_PONGS) {
							finish(1006, true);
							return;
						}
						if (seenPong) missedIdlePongs++;
					} else missedIdlePongs = 0;
					try {
						ping(socket);
					} catch {
						finish(void 0, true);
					}
				}, heartbeatMs);
				heartbeatTimer.unref();
			}
			resolve({
				receive: receive(),
				close,
				send(frame) {
					if (socket.readyState !== WebSocket.OPEN) throw new Error("WebSocket not open");
					socket.send(frame);
				}
			});
		});
	});
}
async function sendMessage(entry, channel, frame, limit) {
	if (!entry.active) throw new Error("WebSocket session closed");
	const { timing, delivery } = entry.active.request;
	const bytes = Buffer.byteLength(frame);
	let incremental = false;
	if (frame.includes("\"previous_response_id\"")) try {
		incremental = typeof JSON.parse(frame).previous_response_id === "string";
	} catch {}
	entry.active.incremental = incremental;
	if (timing) {
		timing.wsFrameBytes = bytes;
		timing.wsIncremental = incremental;
	}
	if (bytes > limit) throw new AIError({ reason: new AIError.Network({
		message: "WebSocket message too large",
		transport: "websocket",
		operation: "write",
		phase: "send",
		delivery: "not-sent",
		code: "message-too-large"
	}) });
	delivery.pending = true;
	timing?.mark("wsSend");
	await channel.send(frame);
	if (timing) timing.wsSentBytes += bytes;
}
function isResponsesApi(api) {
	return api === "responses" || api === "compatible-responses";
}
function selectTransport(config, model, stableSession) {
	if (config.transport !== "websocket" || !stableSession) return "http";
	if (!isResponsesApi(model.api)) return "http";
	if (assertBaseURL(config.baseURL) !== "https://opencode.ai/inference/go/v1" || model.baseURL !== modelBaseURL(model.api, "https://opencode.ai/inference/go/v1")) return "http";
	return "websocket";
}
function route(api, req) {
	const { model: { id, baseURL }, apiKey, headers } = req;
	const settings = {
		apiKey,
		headers,
		baseURL
	};
	switch (api) {
		case "responses": {
			const model = model$1(id, {
				...settings,
				store: false
			});
			const native = { ...model.options?.native };
			delete native.reasoningEffort;
			delete native.reasoningSummary;
			return {
				...model,
				options: {
					...model.options,
					native
				}
			};
		}
		case "compatible-responses": return model$5(id, settings);
		case "chat-completions": {
			const body = req.model.disableThinking && req.effort === "off" ? { thinking: { type: "disabled" } } : req.thinkingBudget !== void 0 ? { thinking_token_budget: req.thinkingBudget } : void 0;
			const model$6 = model(id, {
				...settings,
				body
			});
			const { reasoningField } = req.model;
			return {
				...model$6,
				compatibility: {
					...model$6.compatibility,
					maxTokensField: "max_tokens",
					reasoningField
				}
			};
		}
		case "messages": return model$2(id, settings);
		case "generate-content": return model$3(id, settings);
		case "interactions": return model$4(id, settings);
	}
}
function nativeOptions(api, { effort, thinkingBudget, model }) {
	if (thinkingBudget !== void 0) {
		if (api === "messages") return { thinking: {
			type: "enabled",
			budgetTokens: thinkingBudget
		} };
		if (api === "generate-content") return { thinkingConfig: { thinkingBudget } };
	}
	if (model.disableThinking && effort === "off") {
		if (api === "messages") return { thinking: { type: "disabled" } };
		return api === "chat-completions" ? {} : { reasoningEffort: "none" };
	}
	if (effort === void 0) return {};
	switch (api) {
		case "messages": return {
			thinking: { type: "adaptive" },
			effort
		};
		case "generate-content": return { thinkingConfig: { thinkingLevel: effort.toUpperCase() } };
		case "interactions": return { thinkingLevel: effort };
		case "chat-completions": return { reasoningEffort: effort };
		case "compatible-responses":
		case "responses": return {
			reasoningEffort: effort,
			reasoningSummary: "auto"
		};
	}
}
const CIRCUIT_BREAKER_CODES = /* @__PURE__ */ new Set([
	"websocket_not_supported",
	"unsupported_transport",
	"unsupported_protocol"
]);
const TURN_FALLBACK_CODES = /* @__PURE__ */ new Set([
	"unsupported_model",
	"first_frame_timeout",
	"websocket_connection_limit_reached"
]);
const POST_ACCEPT_FALLBACK_CODES = /* @__PURE__ */ new Set(["first_frame_timeout", "websocket_connection_limit_reached"]);
const LIFECYCLE_EVENTS = /* @__PURE__ */ new Set([
	"response.created",
	"response.in_progress",
	"response.queued"
]);
const POST_OUTPUT_DIRECT_CODES = /* @__PURE__ */ new Set([
	"AUTH",
	"CONTENT_REFUSED",
	"CONTEXT_WINDOW_EXCEEDED",
	"INVALID_CREDENTIAL",
	"INVALID_REQUEST",
	"PERMISSION_DENIED",
	"QUOTA",
	"UNKNOWN_MODEL"
]);
const SAFE_EVENT_TYPE = /^[a-z][a-z0-9._-]{0,63}$/i;
const SAFE_FALLBACK_REASON = /^(?:[a-z][a-z0-9._-]{0,63}|\d{4})$/i;
function safeEventType(value) {
	return typeof value === "string" && SAFE_EVENT_TYPE.test(value) ? value : void 0;
}
function safeFallbackReason(value) {
	return typeof value === "string" && SAFE_FALLBACK_REASON.test(value) ? value : void 0;
}
function processReceivedFrame(attempt, frame) {
	let data;
	try {
		data = JSON.parse(frame);
	} catch {
		if (attempt) {
			attempt.outputStarted = true;
			attempt.request.delivery.outputStarted = true;
		}
		return frame;
	}
	if (!record$1(data)) {
		if (attempt) {
			attempt.outputStarted = true;
			attempt.request.delivery.outputStarted = true;
		}
		return frame;
	}
	const type = typeof data.type === "string" ? data.type : void 0;
	if (attempt) {
		const { timing, delivery } = attempt.request;
		const safeType = safeEventType(type);
		if (timing && safeType) timing.wsLastEvent = safeType;
		if (type === "error" || type === "response.failed") {
			if (!attempt.outputStarted) attempt.errorFrame ??= frame;
			else attempt.postOutputErrorFrame ??= frame;
		} else if (type !== void 0 && LIFECYCLE_EVENTS.has(type)) {
			attempt.accepted = true;
			if (hasExecutionEvidence(data)) {
				attempt.outputStarted = true;
				delivery.outputStarted = true;
			}
		} else if (type === void 0 || type.startsWith("response.") || hasExecutionEvidence(data)) {
			attempt.outputStarted = true;
			delivery.outputStarted = true;
		}
	}
	const items = type === "response.output_item.done" ? [data.item] : type === "response.completed" && record$1(data.response) ? data.response.output : void 0;
	if (!Array.isArray(items)) return frame;
	let changed = false;
	for (const item of items) if (record$1(item) && item.type === "reasoning" && item.encrypted_content === void 0) {
		item.encrypted_content = null;
		changed = true;
	}
	return changed ? JSON.stringify(data) : frame;
}
function wsCloseCodeOf(cause) {
	const reason = cause instanceof AIError ? cause.reason : void 0;
	if (reason?._tag === "Network" && reason.phase === "close" && /^\d{4}$/.test(reason.code ?? "")) return Number(reason.code);
}
function streamClosed(closeCode, detail, retryAfterMs) {
	const message = detail ? `WebSocket stream interrupted: ${detail}` : closeCode !== void 0 ? `WebSocket stream closed (code ${closeCode})` : "WebSocket stream closed unexpectedly";
	return LlmError.fromFailure({
		code: "STREAM_CLOSED",
		message,
		...retryAfterMs !== void 0 ? { providerRetryAfterMs: retryAfterMs } : {}
	});
}
function jsonRetryAfterMs(data, errorObj) {
	for (const source of [errorObj, data]) {
		if (!source) continue;
		const rawMs = source.retry_after_ms;
		if (typeof rawMs === "number" && Number.isFinite(rawMs) && rawMs > 0) {
			const ms = Math.ceil(rawMs);
			if (Number.isSafeInteger(ms)) return ms;
		}
		const rawSec = source.retry_after;
		if (typeof rawSec === "number" && Number.isFinite(rawSec) && rawSec > 0) {
			const ms = Math.ceil(rawSec * 1e3);
			if (Number.isSafeInteger(ms)) return ms;
		}
		if (typeof rawSec === "string" && /^\d+(?:\.\d+)?$/.test(rawSec.trim())) {
			const sec = Number(rawSec.trim());
			if (Number.isFinite(sec) && sec > 0) {
				const ms = Math.ceil(sec * 1e3);
				if (Number.isSafeInteger(ms)) return ms;
			}
		}
	}
}
function extractFrameError(frame, cause, budget) {
	let data;
	try {
		data = JSON.parse(frame);
	} catch {
		return;
	}
	if (!record$1(data)) return void 0;
	if (data.type !== "error" && data.type !== "response.failed") return void 0;
	const nestedResponse = record$1(data.response) ? data.response : void 0;
	const rawError = data.error ?? nestedResponse?.error ?? data;
	const errorObj = record$1(rawError) ? rawError : void 0;
	const status = Number(data.status ?? data.status_code ?? errorObj?.status ?? 0);
	const code = gatewayCode(cause instanceof AIError ? cause.reason : void 0, status, errorObj ?? (typeof rawError === "string" ? rawError : data), budget);
	const hint = typeof errorObj?.code === "string" ? errorObj.code : typeof errorObj?.type === "string" ? errorObj.type : typeof data.code === "string" ? data.code : void 0;
	const message = typeof errorObj?.message === "string" && errorObj.message || typeof rawError === "string" && rawError || typeof data.message === "string" && data.message || cause instanceof AIError && cause.message || "WebSocket request rejected";
	const retryAfterMs = (cause instanceof AIError && cause.retryAfterMs !== void 0 && Number.isSafeInteger(cause.retryAfterMs) && cause.retryAfterMs > 0 ? cause.retryAfterMs : void 0) ?? jsonRetryAfterMs(data, errorObj);
	return {
		data,
		status,
		code,
		hint,
		message: String(message),
		retryAfterMs
	};
}
function hasReportedUsage(usage) {
	const pending = [usage];
	while (pending.length) {
		const value = pending.pop();
		if ((typeof value === "number" || typeof value === "string") && Number(value) > 0) return true;
		if (value && typeof value === "object") for (const child of Object.values(value)) pending.push(child);
	}
	return false;
}
function hasExecutionEvidence(data) {
	const pending = [data];
	while (pending.length) {
		const item = pending.pop();
		if (Array.isArray(item)) {
			for (const child of item) pending.push(child);
			continue;
		}
		if (!record$1(item)) continue;
		if (hasReportedUsage(item.usage) || hasReportedUsage(item.usageMetadata) || hasReportedUsage(item.usage_metadata)) return true;
		for (const output of [
			item.output,
			item.output_text,
			item.choices,
			item.content,
			item.tool_calls,
			item.candidates,
			item.outputs,
			item.steps,
			item.step,
			item.delta,
			item.content_block
		]) if (typeof output === "string" || Array.isArray(output)) {
			if (output.length) return true;
		} else if (record$1(output) && Object.keys(output).length) return true;
		pending.push(item.error, item.errors, item.response, item.interaction, item.message);
	}
	return false;
}
function httpExecutionReported(error) {
	if (!(error instanceof AIError) || !error.reason.body) return false;
	let data;
	try {
		data = JSON.parse(error.reason.body);
	} catch {
		return false;
	}
	return hasExecutionEvidence(data);
}
function imageRejection(cause) {
	if (!(cause instanceof AIError)) return;
	const reason = cause.reason;
	if (reason._tag !== "MediaLimit" && reason._tag !== "PayloadTooLarge") return;
	const status = reason.http?.status;
	if (status !== void 0 && ![
		400,
		413,
		422
	].includes(status)) return;
	const body = reason.body ?? "";
	if (gatewayCode(reason, status, body) !== "INVALID_REQUEST") return;
	if (reason._tag === "PayloadTooLarge") return { kind: "bytes" };
	const otherMedia = /\btoo_many_(?:pdfs|videos|audios)\b/i;
	if (otherMedia.test(reason.code ?? "") || otherMedia.test(body)) return;
	return {
		kind: "count",
		detail: reason.message
	};
}
function assertSafeReplay(attempt, cause) {
	const { delivery, timing, budget } = attempt.request;
	const reason = cause instanceof AIError ? cause.reason : void 0;
	const closeCode = wsCloseCodeOf(cause);
	if (timing && closeCode !== void 0) timing.wsCloseCode = closeCode;
	if (attempt.outputStarted) {
		if (attempt.postOutputErrorFrame !== void 0) {
			const parsed = extractFrameError(attempt.postOutputErrorFrame, cause, budget);
			if (parsed) {
				delivery.pending = false;
				if (POST_OUTPUT_DIRECT_CODES.has(parsed.code)) throw LlmError.fromFailure({
					code: parsed.code,
					message: parsed.message,
					...parsed.status >= 400 ? { status: parsed.status } : {}
				});
				throw streamClosed(closeCode, parsed.message, parsed.retryAfterMs);
			}
		}
		throw streamClosed(closeCode);
	}
	const outcome = reason?._tag === "Network" ? reason.delivery : void 0;
	if (attempt.errorFrame === void 0) {
		if (outcome === "not-sent" || outcome === "rejected") {
			const isHandshake = reason?._tag === "Network" && reason.phase === "connect";
			return {
				kind: "fallback-http",
				reason: reason?._tag === "Network" ? reason.code === "message-too-large" ? "message-too-large" : reason.code === "1009" ? "1009" : isHandshake ? "handshake" : safeFallbackReason(reason.code) ?? outcome : outcome,
				tripBreaker: isHandshake
			};
		}
		throw delivery.pending ? ambiguousDelivery("WebSocket", closeCode) : cause;
	}
	const parsed = extractFrameError(attempt.errorFrame, cause, budget);
	if (!parsed || hasExecutionEvidence(parsed.data)) throw ambiguousDelivery("WebSocket", closeCode);
	const { status, code, hint, message, retryAfterMs } = parsed;
	if (code === "INVALID_REQUEST" && imageRejection(cause)) {
		delivery.pending = false;
		throw cause;
	}
	const isTransportReject = hint !== void 0 && (CIRCUIT_BREAKER_CODES.has(hint) || TURN_FALLBACK_CODES.has(hint));
	if (!attempt.accepted && attempt.incremental && !isTransportReject && (hint === "previous_response_not_found" || outcome === "rejected") && (code === "INVALID_REQUEST" || code === "AI_ERROR")) return {
		kind: "retry-ws",
		reason: hint === "previous_response_not_found" ? "previous_response_not_found" : "stale-checkpoint"
	};
	if ((code === "RATE_LIMIT" && status === 429 && (hint === "websocket_connection_limit_reached" || hint === "first_frame_timeout") || code === "INVALID_REQUEST" || code === "AI_ERROR") && hint !== void 0) {
		if (attempt.accepted) {
			if (POST_ACCEPT_FALLBACK_CODES.has(hint)) return {
				kind: "fallback-http",
				reason: hint,
				tripBreaker: false
			};
		} else if (CIRCUIT_BREAKER_CODES.has(hint)) return {
			kind: "fallback-http",
			reason: hint,
			tripBreaker: true
		};
		else if (TURN_FALLBACK_CODES.has(hint) || hint === "previous_response_not_found") return {
			kind: "fallback-http",
			reason: hint,
			tripBreaker: false
		};
	}
	if (!attempt.accepted && outcome === "rejected" && (code === "INVALID_REQUEST" || code === "AI_ERROR")) return {
		kind: "fallback-http",
		reason: safeFallbackReason(hint) ?? "rejected",
		tripBreaker: false
	};
	delivery.pending = false;
	throw LlmError.fromFailure({
		code,
		message,
		...status >= 400 ? { status } : {},
		...retryAfterMs !== void 0 ? { providerRetryAfterMs: retryAfterMs } : {}
	});
}
function digest(values) {
	return createHash("sha256").update(JSON.stringify(values)).digest("hex");
}
function networkKey(config) {
	return digest([
		config.enabled,
		config.baseURL,
		config.proxyURL,
		config.transport
	]);
}
function ambiguousDelivery(transport = "WebSocket", closeCode) {
	const detail = closeCode !== void 0 ? ` (code ${closeCode})` : "";
	return LlmError.fromFailure({
		code: "AMBIGUOUS_DELIVERY",
		message: `${transport} delivery uncertain${detail}. Check this turn before retrying.`
	});
}
var Inference = class {
	sessions = /* @__PURE__ */ new Map();
	byPoolKey = /* @__PURE__ */ new Map();
	circuitBreaker;
	connSeq = 0;
	circuitBreakerMs;
	pool;
	client;
	disposed = false;
	constructor(transport, settings = {}) {
		this.circuitBreakerMs = settings.circuitBreakerMs ?? CIRCUIT_BREAKER_MS;
		this.pool = WebSocket$1.pool({
			fallback: "never",
			rotateAfter: settings.rotateAfter ?? ROTATE_MS,
			closeIdleAfter: settings.closeIdleAfter ?? IDLE_MS,
			onEvent: ({ type, session: poolKey }) => {
				if (type !== "close" && type !== "protocol-failure") return;
				const entry = this.byPoolKey.get(poolKey);
				if (!entry || entry.active) return;
				if (type === "protocol-failure") this.closeEntry(entry);
				else {
					this.byPoolKey.delete(poolKey);
					if (this.sessions.get(entry.session) === entry) this.sessions.delete(entry.session);
				}
			},
			connector: { connect: (poolKey, handshake) => {
				const entry = this.byPoolKey.get(poolKey);
				if (!entry?.active) throw new Error("WebSocket session closed");
				const { request } = entry.active;
				request.beforeSend();
				request.timing?.mark("connect");
				const connecting = settings.connect ? settings.connect(poolKey, handshake) : connectSocket(handshake, transport, request.config.proxyURL, entry.lifetime.signal, {
					heartbeatMs: settings.heartbeatMs,
					errorCloseGraceMs: settings.errorCloseGraceMs,
					isActive: () => Boolean(entry.active)
				});
				return Promise.resolve(connecting).then((channel) => {
					request.timing?.mark("open");
					return {
						receive: channel.receive,
						close: () => channel.close(),
						send: (frame) => sendMessage(entry, channel, frame, settings.maxMessageBytes ?? MAX_WS_MESSAGE_BYTES)
					};
				});
			} },
			onSend: ({ session: poolKey, frame }) => {
				const attempt = this.byPoolKey.get(poolKey)?.active;
				if (!attempt) throw new Error("WebSocket session closed");
				attempt.request.beforeSend();
				return frame;
			},
			onReceive: ({ session: poolKey, frame }) => {
				const attempt = this.byPoolKey.get(poolKey)?.active;
				if (attempt) {
					const { timing } = attempt.request;
					timing?.mark("frame");
					if (timing) timing.wsFrames = (timing.wsFrames ?? 0) + 1;
				}
				return processReceivedFrame(attempt, frame);
			}
		});
		this.client = AI.make({ webSocket: this.pool });
	}
	openEntry(session, account, network, fingerprint) {
		const entry = {
			poolKey: "ws-" + ++this.connSeq,
			session,
			account,
			network,
			fingerprint,
			lifetime: new AbortController()
		};
		this.sessions.set(session, entry);
		this.byPoolKey.set(entry.poolKey, entry);
		return entry;
	}
	closeEntry(entry) {
		if (this.sessions.get(entry.session) === entry) this.sessions.delete(entry.session);
		if (this.byPoolKey.get(entry.poolKey) === entry) this.byPoolKey.delete(entry.poolKey);
		entry.lifetime.abort();
		this.pool.close(entry.poolKey).catch(() => {});
	}
	wsCircuitOpen(config) {
		const breaker = this.circuitBreaker;
		if (!breaker) return void 0;
		if (breaker.network !== networkKey(config) || Date.now() >= breaker.until) {
			this.circuitBreaker = void 0;
			return;
		}
		return breaker.reason;
	}
	tripCircuitBreaker(config, reason) {
		if (this.circuitBreakerMs <= 0) return;
		this.circuitBreaker = {
			network: networkKey(config),
			reason: safeFallbackReason(reason) ?? "fallback",
			until: Date.now() + this.circuitBreakerMs
		};
	}
	drainSession(session) {
		const entry = this.sessions.get(session);
		if (!entry) return;
		if (entry.active) entry.draining = true;
		else this.closeEntry(entry);
	}
	closeSession(session) {
		const entry = this.sessions.get(session);
		if (entry) this.closeEntry(entry);
	}
	closeAccount(account) {
		for (const entry of [...this.sessions.values()]) if (entry.account === account) this.closeEntry(entry);
	}
	clear() {
		this.circuitBreaker = void 0;
		for (const entry of [...this.sessions.values()]) this.closeEntry(entry);
	}
	sync(config) {
		const network = networkKey(config);
		if (this.circuitBreaker && this.circuitBreaker.network !== network) this.circuitBreaker = void 0;
		const accounts = new Set(accountsOf(config).map((account) => account.apiKeyEnv));
		const enabled = new Set(enabledAccounts(config).map((account) => account.apiKeyEnv));
		for (const entry of [...this.sessions.values()]) if (entry.network !== network || !accounts.has(entry.account)) this.closeEntry(entry);
		else if (!enabled.has(entry.account)) {
			if (entry.active) entry.draining = true;
			else this.closeEntry(entry);
		}
	}
	async dispose() {
		this.disposed = true;
		this.clear();
		await this.pool.closeAll();
		await this.client.dispose();
	}
	run(req, poolKey) {
		const api = poolKey ? "responses" : req.model.api;
		const native = nativeOptions(api, req);
		return this.client.stream({
			...req.context,
			model: route(api, req),
			native,
			maxTokens: req.maxTokens,
			includeRaw: api === "generate-content",
			temperature: req.model.temperature === false ? void 0 : req.temperature,
			affinity: req.sessionId,
			stop: req.stop,
			http: {
				fetch: req.fetch,
				timeout: false
			}
		}, {
			signal: req.signal,
			webSocket: poolKey ? {
				session: poolKey,
				idleTimeout: false
			} : void 0
		});
	}
	async *stream(req) {
		let wsFullRetried = false;
		for (let retries = 0;; retries++) {
			req.signal.throwIfAborted();
			if (this.disposed) throw new LlmError("OpenCode adapter disposed", "NO_ADAPTER");
			let observed = false;
			try {
				if (req.transport === "websocket") {
					let outcome = yield* this.socketAttempt(req);
					if (outcome.kind === "retry-ws" && !wsFullRetried) {
						wsFullRetried = true;
						if (req.timing) {
							req.timing.wsFullRetry = true;
							req.timing.wsFallback = safeFallbackReason(outcome.reason) ?? "retry-ws";
						}
						req.signal.throwIfAborted();
						outcome = yield* this.socketAttempt(req);
					}
					if (outcome.kind === "completed") return;
					const reason = safeFallbackReason(outcome.reason) ?? "fallback";
					if (req.timing) req.timing.wsFallback = reason;
					if (outcome.kind === "fallback-http" && outcome.tripBreaker) this.tripCircuitBreaker(req.config, reason);
					req.signal.throwIfAborted();
					const context = await req.projectImages?.("http") ?? req.context;
					req = {
						...req,
						transport: "http",
						context
					};
				}
				for await (const event of this.run(req)) {
					observed = true;
					yield event;
				}
				return;
			} catch (error) {
				if (req.transport === "http" && httpExecutionReported(error)) throw ambiguousDelivery("HTTP");
				if (observed || req.delivery.pending || !req.projectImages || retries >= 4) throw error;
				req.signal.throwIfAborted();
				const failure = imageRejection(error);
				if (!failure) throw error;
				const context = await req.projectImages(req.transport, failure);
				if (!context) throw error;
				if (req.timing) req.timing.imageRecoveries = retries + 1;
				req = {
					...req,
					context
				};
			}
		}
	}
	async *socketAttempt(req) {
		const { sessionId, config, model, signal } = req;
		const account = config.apiKeyEnv;
		const fingerprint = digest([
			sessionId,
			account,
			req.credentialVersion,
			req.apiKey,
			model.id,
			model.api,
			model.baseURL,
			config.proxyURL
		]);
		const existing = this.sessions.get(sessionId);
		if (existing?.active) return {
			kind: "fallback-http",
			reason: "concurrent",
			tripBreaker: false
		};
		if (existing && existing.fingerprint !== fingerprint) this.closeEntry(existing);
		const entry = existing && existing.fingerprint === fingerprint ? existing : this.openEntry(sessionId, account, networkKey(config), fingerprint);
		const attempt = {
			request: req,
			incremental: false,
			accepted: false,
			outputStarted: false
		};
		entry.active = attempt;
		const abort = () => {
			if (this.sessions.get(sessionId) === entry) this.closeEntry(entry);
		};
		signal.addEventListener("abort", abort, { once: true });
		let finish;
		let action;
		try {
			for await (const event of this.run(req, entry.poolKey)) {
				attempt.outputStarted = true;
				req.delivery.outputStarted = true;
				if (event.type === "finish") finish = event;
				else yield event;
			}
			if (!finish) throw attempt.outputStarted ? streamClosed() : ambiguousDelivery();
		} catch (error) {
			finish = void 0;
			signal.throwIfAborted();
			if (entry.lifetime.signal.aborted) {
				if (attempt.outputStarted) throw streamClosed(wsCloseCodeOf(error));
				if (req.delivery.pending) throw ambiguousDelivery();
				throw new LlmError("WebSocket session closed", "INVALID_PREPARED_CALL");
			}
			action = assertSafeReplay(attempt, error);
			req.delivery.pending = false;
		} finally {
			signal.removeEventListener("abort", abort);
			entry.active = void 0;
			if (!finish || entry.draining) abort();
		}
		if (!finish) return action;
		yield finish;
		return { kind: "completed" };
	}
};
// src/host/llm/request.ts
const CONTEXT_MARGIN = 4096;
const TITLE_OUTPUT_RESERVE = 1024;
function titleEffort(model) {
	if (model.disableThinking) return "off";
	return [
		"off",
		"none",
		"minimal",
		"low",
		"medium",
		"high",
		"xhigh",
		"max"
	].find((level) => model.efforts.includes(level)) ?? model.efforts[0];
}
function observe(observer) {
	if (observer === void 0) return;
	try {
		observer();
	} catch {}
}
var OpencodeGoRequestExecutor = class {
	options;
	transport;
	inference;
	imageLimits = new ImageLimits();
	processor = new ImageProcessor();
	constructor(options, transport) {
		this.options = options;
		this.transport = transport;
		this.inference = new Inference(transport, options.sockets);
	}
	async dispose() {
		await Promise.all([this.inference.dispose(), this.processor.dispose()]);
	}
	async *stream(options, snapshot) {
		const { config, model, sessionId } = snapshot;
		const title = options.purpose === "session-title";
		const thinkingBudget = title ? model.titleThinkingBudget : void 0;
		const requested = options.maxTokens ?? (title ? TITLE_OUTPUT_RESERVE + (thinkingBudget ?? 0) : void 0);
		const effort = options.reasoningEffort ?? (title ? titleEffort(model) : modelDefaultEffortOf(model, config));
		if (options.reasoningEffort !== void 0 && !model.efforts.includes(options.reasoningEffort)) throw new LlmError(`opencode-go model "${model.id}" does not support reasoning effort "${effort}"`, "UNSUPPORTED_REASONING_EFFORT");
		const budget = contextBudget(options);
		const reservedMaxTokens = requested === void 0 ? void 0 : Math.min(requested, model.maxTokens);
		let transport = selectTransport(config, model, Boolean(options.sessionId?.trim() && !options.purpose));
		let circuitReason;
		if (transport === "websocket") {
			circuitReason = this.inference.wsCircuitOpen(config);
			if (circuitReason !== void 0) transport = "http";
		}
		const usesResponses = isResponsesApi(model.api);
		const minRoom = usesResponses ? Math.min(16, model.maxTokens) : 1;
		const room = Math.max(minRoom, model.contextWindow - budget.tokens - CONTEXT_MARGIN);
		const maxTokens = Math.min(reservedMaxTokens ?? model.maxTokens, room);
		if (usesResponses && maxTokens < 16) throw new LlmError(title ? "OpenAI Responses needs a title output budget of at least 16 tokens" : "OpenAI Responses needs an output budget of at least 16 tokens", "INVALID_REQUEST");
		if (title && thinkingBudget !== void 0 && maxTokens < thinkingBudget + TITLE_OUTPUT_RESERVE) throw new LlmError("Insufficient title output budget for mandatory thinking", "INVALID_REQUEST");
		const consumer = new AbortController();
		const upstream = options.signal === void 0 ? consumer.signal : AbortSignal.any([options.signal, consumer.signal]);
		using watchdog = idleWatchdog(upstream, config.streamIdleTimeoutMs, "LLM_STREAM_IDLE_TIMEOUT");
		using preparation = deadline(watchdog.signal, config.requestPreparationTimeoutMs ?? 6e4, "LLM_PREPARATION_TIMEOUT");
		const timing = this.options.onTiming ? new TransportTiming() : void 0;
		if (timing && circuitReason !== void 0) {
			timing.wsCircuitOpen = true;
			timing.wsFallback = circuitReason;
		}
		let outcome = "interrupted";
		let timedOutOutcome = false;
		let outputStarted = false;
		const delivery = {
			pending: false,
			get outputStarted() {
				return outputStarted;
			},
			set outputStarted(value) {
				if (value && !outputStarted) {
					outputStarted = true;
					snapshot.onOutputStarted?.();
				}
			}
		};
		let sendRejection;
		try {
			const apiKey = await waitWithSignal(() => this.options.resolveApiKey(config, preparation.signal), preparation.signal);
			if (!apiKey) throw new LlmError("llm-opencode-go: no credential resolved for the route", "MISSING_CREDENTIAL");
			snapshot.checkApiKey(apiKey);
			const limits = this.imageLimits.forRequest(sessionId, model, transport);
			const imageRequest = imageContextForRequest(options.messages, model, this.processor, limits, this.options.imageAccess);
			const onReplayDegrade = this.options.onReplayDegrade === void 0 ? void 0 : (reason) => {
				observe(() => this.options.onReplayDegrade?.(reason));
			};
			const context = await waitWithSignal(() => toContext({
				...options,
				signal: preparation.signal
			}, model.api, imageRequest, onReplayDegrade), preparation.signal);
			preparation[Symbol.dispose]();
			watchdog.signal.throwIfAborted();
			const diagnostics = {
				provider: String(options.provider),
				model: model.id,
				apiKey,
				proxyURL: config.proxyURL,
				contextWindow: model.contextWindow,
				maxTokens,
				estimatedContextTokens: budget.tokens,
				reservedMaxTokens,
				inputChars: budget.chars,
				signal: watchdog.signal
			};
			const fetch = this.transport.forInference(model.baseURL, config.proxyURL);
			const beforeSend = () => {
				try {
					snapshot.beforeSend();
				} catch (error) {
					sendRejection = { error };
					throw error;
				}
			};
			const iterator = toStreamChunks(this.inference.stream({
				timing,
				config,
				model,
				apiKey,
				credentialVersion: snapshot.credentialVersion,
				context,
				budget: {
					contextWindow: model.contextWindow,
					reservedMaxTokens,
					estimatedContextTokens: budget.tokens
				},
				delivery,
				effort,
				thinkingBudget,
				signal: watchdog.signal,
				beforeSend,
				transport,
				projectImages: imageRequest && (async (protocol, failure) => {
					const sent = imageRequest.sent;
					if (imageRequest.limits?.transport !== protocol) imageRequest.limits = this.imageLimits.forRequest(sessionId, model, protocol);
					if (failure && (!sent || !imageRequest.limits.recover(failure, sent))) return;
					const next = await toContext({
						...options,
						signal: watchdog.signal
					}, model.api, imageRequest, onReplayDegrade);
					if (failure && sent && imageRequest.sent.count >= sent.count) return;
					return next;
				}),
				maxTokens,
				sessionId,
				headers: {
					...attributionHeaders(),
					"x-opencode-session": sessionId
				},
				temperature: options.temperature,
				stop: options.stop,
				fetch: (input, init) => {
					beforeSend();
					if (timing) {
						const body = init?.body;
						if (typeof body === "string") timing.httpBytes = Buffer.byteLength(body);
						else if (ArrayBuffer.isView(body) || body instanceof ArrayBuffer) timing.httpBytes = body.byteLength;
					}
					timing?.mark("httpSend");
					const response = fetch(input, init);
					return timing ? response.then((value) => {
						timing.mark("headers");
						return value;
					}) : response;
				}
			}), model.api, diagnostics);
			let exhausted = false;
			try {
				while (true) {
					const result = await waitWithSignal(() => watchdog.next(iterator), watchdog.signal);
					if (sendRejection) throw sendRejection.error;
					if (timeoutOf(watchdog.signal, "LLM_REQUEST_TIMEOUT")) throw new LlmError("opencode-go whole request timeout", "TIMEOUT");
					if (timeoutOf(watchdog.signal, "LLM_STREAM_IDLE_TIMEOUT") !== void 0) throw new LlmError("opencode-go stream idle timeout", "TIMEOUT");
					if (result.done) {
						exhausted = true;
						return;
					}
					const chunk = result.value;
					if (!outputStarted && chunk.type !== "finish" && chunk.type !== "usage" && hasGoOutput(chunk)) delivery.outputStarted = true;
					if (chunk.type === "text-delta" && chunk.text) timing?.mark("text");
					if (chunk.type === "finish") {
						if (delivery.outputStarted && chunk.reason.kind === "error" && (chunk.reason.failure.code === "TRANSPORT" || chunk.reason.failure.code === "TIMEOUT")) chunk.reason.failure = {
							...chunk.reason.failure,
							code: "STREAM_CLOSED"
						};
						const { kind } = chunk.reason;
						outcome = kind === "error" ? chunk.reason.failure.code : kind;
						if (imageRequest?.sent?.count && (kind === "stop" || kind === "tool-calls" || kind === "max-tokens")) imageRequest.limits?.commit();
					}
					yield chunk;
				}
			} finally {
				if (!exhausted) {
					consumer.abort("opencode-go stream consumer stopped");
					try {
						iterator.return(void 0).catch(() => {});
					} catch (_abortedSdkTeardown) {}
				}
			}
		} catch (error) {
			const timedOut = timeoutOf(watchdog.signal, "LLM_REQUEST_TIMEOUT") !== void 0 || timeoutOf(watchdog.signal, "LLM_STREAM_IDLE_TIMEOUT") !== void 0;
			timedOutOutcome = timedOut;
			outcome = timedOut ? delivery.outputStarted ? "STREAM_CLOSED" : delivery.pending ? "AMBIGUOUS_DELIVERY" : "TIMEOUT" : options.signal?.aborted ? "aborted" : error instanceof LlmError ? error.code : "error";
			if (delivery.outputStarted && timedOut) throw new LlmError("OpenCode stream timed out after partial output", "STREAM_CLOSED", { cause: error });
			if (delivery.pending && timedOut) throw ambiguousDelivery();
			if (timeoutOf(preparation.signal, "LLM_PREPARATION_TIMEOUT")) throw new LlmError("opencode-go credential/image preparation timeout", "TIMEOUT", { cause: error });
			if (timeoutOf(watchdog.signal, "LLM_REQUEST_TIMEOUT")) throw new LlmError("opencode-go whole request timeout", "TIMEOUT", { cause: error });
			if (timeoutOf(watchdog.signal, "LLM_STREAM_IDLE_TIMEOUT") !== void 0) throw new LlmError("opencode-go stream idle timeout", "TIMEOUT", { cause: error });
			if (options.signal?.aborted) throw new LlmError("opencode-go request aborted by caller", "ABORTED", { cause: error });
			throw sendRejection ? sendRejection.error : error;
		} finally {
			if (timing) {
				const marks = timing.marks;
				const transport = marks.connect !== void 0 || timing.wsFrameBytes !== void 0 ? marks.httpSend === void 0 ? "websocket" : "websocket→http" : marks.httpSend === void 0 ? "unsent" : "http";
				observe(() => this.options.onTiming?.(JSON.stringify({
					model: model.id,
					transport,
					reused: timing.wsFrameBytes !== void 0 && marks.connect === void 0,
					wsFrameBytes: timing.wsFrameBytes,
					wsSentBytes: timing.wsFrameBytes === void 0 ? void 0 : timing.wsSentBytes,
					imageRecoveries: timing.imageRecoveries,
					wsIncremental: timing.wsIncremental,
					wsCloseCode: timing.wsCloseCode,
					wsFrames: timing.wsFrames,
					wsLastEvent: timing.wsLastEvent,
					wsFallback: timing.wsFallback,
					wsFullRetry: timing.wsFullRetry,
					wsCircuitOpen: timing.wsCircuitOpen,
					httpBytes: timing.httpBytes,
					ms: {
						...marks,
						total: timing.elapsed()
					},
					outcome: options.signal?.aborted && !timedOutOutcome ? "aborted" : outcome
				})));
			}
		}
	}
};
// src/host/rpc-auth.ts
/**
* Enforce host-owner authorization on a TypertRemoteService RPC call.
*
* When `allowInProcess` is true, direct in-process host calls (where
* `ctx.invocation === undefined`) are allowed while any remote RPC caller
* must carry an `'owner'` principal. Otherwise an active owner RPC invocation
* is required (fail-closed).
*/
function requireHostOwner(ctx, message, { allowInProcess = false } = {}) {
	const invocation = ctx.invocation;
	if (invocation === void 0) {
		if (allowInProcess) return;
		throw new RemoteError("gateway/bad-request", message, {});
	}
	if (invocation.peer.principal.kind !== "owner") throw new RemoteError("gateway/bad-request", message, {});
}
// src/host/llm/catalog.ts
const MODEL_LISTING_MAX_BYTES = 16777216;
const CACHE_MAX_BYTES = 16781312;
const FETCH_TIMEOUT_MS = 3e4;
const STALE_WHILE_REVALIDATE_MS = 3e5;
function catalogCachePath() {
	return cachePath("go.models.json");
}
function catalogETag(value) {
	return typeof value === "string" && value.length <= 1024 && /^(W\/)?"[\x21\x23-\x7e\x80-\xff]*"$/.test(value) ? value : void 0;
}
async function readCatalogCache(path, sourceURL) {
	try {
		const info = await stat(path);
		if (!info.isFile() || info.size > CACHE_MAX_BYTES) return void 0;
		const chunks = [];
		let size = 0;
		for await (const chunk of createReadStream(path)) {
			size += chunk.length;
			if (size > CACHE_MAX_BYTES) return void 0;
			chunks.push(chunk);
		}
		const value = JSON.parse(Buffer.concat(chunks, size).toString("utf8"));
		if (value?.version !== 1 || value.sourceURL !== sourceURL || typeof value.savedAtMs !== "number" || !Number.isSafeInteger(value.savedAtMs) || value.savedAtMs < 0 || value.savedAtMs > Date.now() || value.etag !== void 0 && catalogETag(value.etag) === void 0) return void 0;
		return {
			body: value.body,
			savedAtMs: value.savedAtMs,
			etag: catalogETag(value.etag)
		};
	} catch {
		return;
	}
}
async function writeCatalogCache(path, sourceURL, value) {
	return writeCacheFile(path, {
		version: 1,
		sourceURL,
		...value
	}, CACHE_MAX_BYTES);
}
function catalogAborted(signal) {
	return new LlmError("opencode-go catalog request aborted by caller", "ABORTED", { cause: signal.reason });
}
var OpencodeGoCatalog = class {
	baseURL;
	refreshMs;
	onFallback;
	onOmitted;
	onRefresh;
	fetcher;
	onWarning;
	onPricesReady;
	served;
	pending;
	initialized;
	cached;
	startupCache;
	refreshAtMs = 0;
	failures = 0;
	url;
	cachePath;
	constructor(baseURL, refreshMs, onFallback = () => {}, onOmitted = () => {}, onRefresh = () => {}, fetcher, onWarning, onPricesReady) {
		this.baseURL = baseURL;
		this.refreshMs = refreshMs;
		this.onFallback = onFallback;
		this.onOmitted = onOmitted;
		this.onRefresh = onRefresh;
		this.fetcher = fetcher;
		this.onWarning = onWarning;
		this.onPricesReady = onPricesReady;
		this.baseURL = assertBaseURL(baseURL);
		this.url = `${this.baseURL}/models`;
		this.cachePath = catalogCachePath();
	}
	peek() {
		return this.served;
	}
	/** Update the cache TTL without discarding the served snapshot or any in-flight refresh. */
	setRefreshMinutes(minutes) {
		const nextMs = minutes * 6e4;
		if (this.refreshMs === nextMs) return;
		this.refreshMs = nextMs;
		if (this.served !== void 0 && this.served !== this.startupCache) this.refreshAtMs = this.nextRefreshAtMs(this.served.fetchedAtMs);
	}
	nextRefreshAtMs(fetchedAtMs) {
		return fetchedAtMs + (this.failures === 0 ? this.refreshMs : Math.min(this.refreshMs, 5e3 * 2 ** (this.failures - 1), 6e4));
	}
	async snapshot(force = false, signal) {
		await waitWithSignal(() => this.initialized ??= this.restore(), signal, catalogAborted);
		if (!force && this.served && Date.now() < this.refreshAtMs) return this.served;
		const background = !force && this.startupCache !== void 0 && this.served === this.startupCache;
		const pending = this.pending ??= this.refresh(!force && this.served !== void 0).finally(() => {
			this.pending = void 0;
			this.startupCache = void 0;
		});
		pending.catch(() => {});
		return background ? this.served : waitWithSignal(() => pending, signal, catalogAborted);
	}
	empty() {
		return {
			details: /* @__PURE__ */ new Map(),
			models: /* @__PURE__ */ new Map(),
			unavailable: /* @__PURE__ */ new Map(),
			live: false,
			fetchedAtMs: Date.now()
		};
	}
	build(directory, live, updatedAtMs) {
		return {
			details: directory.details,
			models: directory.models,
			unavailable: directory.errors,
			live,
			updatedAtMs,
			fetchedAtMs: Date.now(),
			...directory.warning === void 0 ? {} : { warning: directory.warning }
		};
	}
	async restore() {
		const cached = await readCatalogCache(this.cachePath, this.url);
		if (!cached) return;
		try {
			this.served = this.build(readModelDirectory(cached.body, this.baseURL), false, cached.savedAtMs);
			this.startupCache = this.served;
			this.cached = cached;
			this.onPricesReady?.();
		} catch {}
	}
	async refresh(notify) {
		const previousBody = this.cached?.body;
		let snapshot;
		try {
			const { response, body } = await fetchJsonResponse(this.url, {
				method: "GET",
				cache: "no-cache",
				headers: {
					...attributionHeaders(),
					accept: "application/json",
					...this.cached?.etag === void 0 ? {} : { "if-none-match": this.cached.etag }
				},
				signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
				redirect: "error"
			}, MODEL_LISTING_MAX_BYTES, "gzip", this.fetcher);
			const notModified = response.status === 304 && this.cached !== void 0;
			if (!notModified && !response.ok) throw new LlmError(`HTTP ${response.status}`, "DISCOVERY_FAILED");
			const document = notModified ? this.cached.body : body;
			let directory;
			try {
				directory = readModelDirectory(document, this.baseURL);
			} catch (error) {
				throw new LlmError(`invalid model listing: ${error instanceof Error ? error.message : "invalid data"}`, "DISCOVERY_FAILED", { cause: error });
			}
			this.cached = {
				body: document,
				savedAtMs: Date.now(),
				etag: catalogETag(response.headers.get("etag")) ?? (notModified ? this.cached?.etag : void 0)
			};
			snapshot = this.build(directory, true, this.cached.savedAtMs);
			await writeCatalogCache(this.cachePath, this.url, this.cached);
			this.failures = 0;
		} catch (error) {
			const detail = error instanceof LlmError ? error.message : error instanceof SyntaxError ? "invalid JSON response" : error instanceof RangeError ? `response exceeds the ${MODEL_LISTING_MAX_BYTES} byte limit` : transportFailure(error);
			const failure = new LlmError(`could not refresh ${diagnosticURL(this.url)}: ${detail}`, "DISCOVERY_FAILED", { cause: error });
			snapshot = {
				...this.served ?? this.empty(),
				live: false,
				failure,
				fetchedAtMs: Date.now()
			};
			this.failures = Math.min(this.failures + 1, 5);
			try {
				this.onFallback({
					url: diagnosticURL(this.url),
					error: failure,
					kept: snapshot.models.size
				});
			} catch {}
		}
		const pricesUpdated = snapshot.live && this.cached?.body !== previousBody;
		this.served = snapshot;
		this.refreshAtMs = this.nextRefreshAtMs(snapshot.fetchedAtMs);
		try {
			if (pricesUpdated) this.onPricesReady?.();
			if (snapshot.warning && snapshot.live) this.onWarning?.(snapshot.warning);
			if (snapshot.unavailable.size) this.onOmitted([...snapshot.unavailable.keys()]);
			if (notify) this.onRefresh();
		} catch {}
		return snapshot;
	}
	async forModel(id, signal) {
		if (signal?.aborted) throw catalogAborted(signal);
		const cached = this.served;
		if (cached?.models.has(id) && cached.updatedAtMs !== void 0 && Date.now() < cached.updatedAtMs + this.refreshMs + STALE_WHILE_REVALIDATE_MS) {
			this.snapshot().catch(() => {});
			return cached;
		}
		let snapshot = await this.snapshot(false, signal);
		if (!snapshot.models.has(id) && (snapshot === cached || this.pending !== void 0) || this.pending !== void 0 && snapshot.updatedAtMs !== void 0 && Date.now() >= snapshot.updatedAtMs + this.refreshMs + STALE_WHILE_REVALIDATE_MS) snapshot = await this.snapshot(true, signal);
		if (snapshot.unavailable.has(id)) throw LlmError.fromFailure({
			code: "MODEL_METADATA_UNAVAILABLE",
			message: `opencode-go model "${id}" cannot be configured (${snapshot.unavailable.get(id)}). Refresh the model list to retry.`
		});
		if (!snapshot.models.has(id) && !snapshot.live) throw listingError(snapshot);
		return snapshot;
	}
};
function listingError(snapshot) {
	return new LlmError(`llm-opencode-go: ${snapshot.failure instanceof Error ? snapshot.failure.message : "the live model listing is unreachable"}; refresh the model list to retry`, "DISCOVERY_FAILED", { cause: snapshot.failure });
}
function catalogGoModel(snapshot, model) {
	const { id, name, price, efforts } = model;
	return {
		id,
		name,
		...price && { price },
		...efforts.length > 0 ? { efforts: [...efforts] } : {},
		...snapshot.details.get(id)
	};
}
function describeCatalog(snapshot) {
	return sortModels([...[...snapshot.models.values()].map((model) => ({
		...catalogGoModel(snapshot, model),
		contextWindow: model.contextWindow,
		maxTokens: model.maxTokens
	})), ...[...snapshot.unavailable.keys()].map((id) => ({
		id,
		name: id,
		configurationMissing: true,
		...snapshot.details.get(id)
	}))]);
}
async function discoverCatalogModels(catalog, signal) {
	const snapshot = await catalog.snapshot(true, signal);
	if (!snapshot.live) throw listingError(snapshot);
	return describeCatalog(snapshot).map(({ id, name, contextWindow, maxTokens }) => ({
		id,
		name: snapshot.unavailable.has(id) ? `${id} (configuration unavailable: ${snapshot.unavailable.get(id)})` : name,
		contextWindow,
		maxTokens
	}));
}
async function discoverSettingsModels(catalog) {
	const snapshot = await catalog.snapshot(true);
	const error = snapshot.live ? void 0 : listingError(snapshot).message;
	return {
		models: describeCatalog(snapshot),
		stale: !snapshot.live,
		...snapshot.updatedAtMs === void 0 ? {} : { updatedAt: snapshot.updatedAtMs },
		...error && { error },
		...snapshot.warning === void 0 ? {} : { warning: snapshot.warning }
	};
}
var GoCatalogManager = class {
	options;
	current;
	constructor(options) {
		this.options = options;
	}
	forConfig(config) {
		const baseURL = assertBaseURL(config.baseURL);
		const key = JSON.stringify([baseURL, assertProxyURL(config.proxyURL)]);
		if (this.current?.key !== key) {
			const catalog = new OpencodeGoCatalog(baseURL, config.refreshMinutes * 6e4, this.options.onFallback, this.options.onOmitted, () => {
				if (this.current?.catalog === catalog) this.options.onRefresh?.();
			}, this.options.transport.forProxy(config.proxyURL), this.options.onWarning, () => {
				if (this.current?.catalog === catalog) this.options.onPricesReady?.();
			});
			this.current = {
				key,
				catalog
			};
		} else this.current.catalog.setRefreshMinutes(config.refreshMinutes);
		return this.current.catalog;
	}
};
const PROBE_TIMEOUT_MS = 1e4;
async function probeGatewayEndpoint(rawBaseURL, fetcher) {
	const started = Date.now();
	let baseURL;
	try {
		baseURL = assertBaseURL(rawBaseURL);
	} catch (error) {
		return {
			ok: false,
			latencyMs: 0,
			error: (error instanceof Error ? error.message : String(error)).slice(0, 1024)
		};
	}
	const url = `${baseURL}/models`;
	const safeUrl = diagnosticURL(url).slice(0, 2048);
	try {
		const { response, body } = await fetchJsonResponse(url, {
			method: "GET",
			cache: "no-cache",
			headers: {
				...attributionHeaders(),
				accept: "application/json"
			},
			signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
			redirect: "error"
		}, MODEL_LISTING_MAX_BYTES, "gzip", fetcher);
		const latencyMs = Math.max(0, Date.now() - started);
		if (!response.ok) return {
			ok: false,
			url: safeUrl,
			status: response.status,
			latencyMs,
			error: `HTTP ${response.status}`
		};
		try {
			const directory = readModelDirectory(body, baseURL);
			return {
				ok: true,
				url: safeUrl,
				status: response.status,
				latencyMs,
				modelCount: directory.models.size
			};
		} catch (error) {
			return {
				ok: false,
				url: safeUrl,
				status: response.status,
				latencyMs,
				error: ("invalid model listing: " + (error instanceof Error ? error.message : "invalid data")).slice(0, 1024)
			};
		}
	} catch (error) {
		return {
			ok: false,
			url: safeUrl,
			latencyMs: Math.max(0, Date.now() - started),
			error: (error instanceof LlmError ? error.message : error instanceof SyntaxError ? "invalid JSON response" : error instanceof RangeError ? `response exceeds the ${MODEL_LISTING_MAX_BYTES} byte limit` : transportFailure(error)).slice(0, 1024)
		};
	}
}
var GoModelsService = class extends TypertRemoteService {
	options;
	constructor(ctx, options) {
		super(ctx, "opencodeGoModels");
		this.options = options;
	}
	async read() {
		requireHostOwner(this.ctx, "OpenCode Go model catalog access requires the host owner", { allowInProcess: true });
		try {
			return await discoverSettingsModels(this.options.catalog());
		} finally {
			this.options.onRefresh?.();
		}
	}
	async probe(input = {}) {
		requireHostOwner(this.ctx, "OpenCode Go gateway probing requires the host owner", { allowInProcess: true });
		const live = this.options.config?.();
		const rawProxy = input.proxyURL !== void 0 ? input.proxyURL.trim() : live?.proxyURL ?? "";
		let proxy;
		try {
			proxy = assertProxyURL(rawProxy);
		} catch (error) {
			return {
				ok: false,
				latencyMs: 0,
				error: (error instanceof Error ? error.message : String(error)).slice(0, 1024)
			};
		}
		const baseURL = input.baseURL?.trim() || live?.baseURL || "https://opencode.ai/inference/go/v1";
		if (!proxy) return probeGatewayEndpoint(baseURL);
		const probeTransport = new ProxyTransport();
		try {
			return await probeGatewayEndpoint(baseURL, probeTransport.forProxy(proxy));
		} finally {
			await probeTransport.dispose();
		}
	}
};
// src/host/accounts/commands.ts
function accountSettingsRow(settings) {
	return settings.describe().find((row) => row.ns === PROFILE_ENTRY_ID);
}
var GoAccountCommands = class {
	logger;
	health;
	settingsChanged;
	connection;
	queue = Promise.resolve();
	constructor(logger, health, settingsChanged) {
		this.logger = logger;
		this.health = health;
		this.settingsChanged = settingsChanged;
	}
	connect(settings, credentials) {
		const connection = this.connection = {
			settings,
			credentials
		};
		this.settingsChanged();
		return () => {
			if (this.connection !== connection) return;
			this.connection = void 0;
			this.settingsChanged();
		};
	}
	enqueue(work) {
		const pending = this.queue.then(work);
		this.queue = pending.catch(() => {});
		return pending;
	}
	read(connection) {
		if (this.connection !== connection) throw new Error("Account connection changed");
		const row = accountSettingsRow(connection.settings);
		if (!row) throw new Error("Account settings are unavailable");
		return {
			...row,
			value: row.value
		};
	}
	execute(raw) {
		const command = parseAccountCommand(raw);
		const connection = this.connection;
		return this.enqueue(async () => {
			if (!connection || this.connection !== connection) return "rejected";
			try {
				return await this.executeCommand(connection, command);
			} catch {
				this.logger.warn("llm-opencode-go: account command failed; reload settings and retry");
				return "unknown";
			}
		});
	}
	publishCredential(ref, key) {
		const parsed = normalizeApiKey(key);
		this.health.publish(ref, this.health.version(ref), parsed.ok ? { key: parsed.value } : "unavailable");
	}
	async discardUnusedKey({ settings, credentials }, ref, key) {
		const id = credentialRef(ref);
		if ((await credentials.resolve(id))?.value !== key) return;
		const row = accountSettingsRow(settings);
		if (!row || accountsOf(row.value).some((entry) => entry.apiKeyEnv === ref)) return;
		await credentials.unset(id);
	}
	async restoreRemovedKey({ settings, credentials }, account, previous) {
		const id = credentialRef(account.apiKeyEnv);
		if (await credentials.resolve(id)) return;
		const row = accountSettingsRow(settings);
		if (!row) return;
		if (accountsOf(row.value).some((entry) => entry.id === account.id && entry.apiKeyEnv === account.apiKeyEnv)) await credentials.set(id, previous);
	}
	async executeCommand(connection, command) {
		const { credentials } = connection;
		let row = this.read(connection);
		let value = row.value;
		const write = async (patch) => {
			if (this.connection !== connection) return "rejected";
			const ops = Object.entries(patch).map(([field, value]) => ({
				op: "set",
				path: [field],
				value
			}));
			await connection.settings.mutate(row.ns, ops, row.revision);
			this.settingsChanged();
			return "applied";
		};
		if (command.kind === "set-account-mode") return write({ accountMode: command.mode });
		if (command.kind === "add") {
			const parsed = normalizeApiKey(command.key);
			if (!parsed.ok) return "rejected";
			const ref = ACCOUNT_REF_PREFIX + command.id.toUpperCase();
			if (value.accounts?.some((account) => account.id === command.id && account.apiKeyEnv === ref)) return "applied";
			const accounts = accountsOf(value);
			const conflicts = (rows) => rows.length >= 20 || rows.some((account) => account.id === command.id || account.apiKeyEnv === ref);
			if (conflicts(accounts)) return "rejected";
			const target = await credentials.describe(credentialRef(ref));
			if (target.configured || !target.writable || conflicts(accountsOf(this.read(connection).value))) return "rejected";
			await credentials.set(credentialRef(ref), parsed.value);
			try {
				row = this.read(connection);
				value = row.value;
				const retained = accountsOf(value);
				if (conflicts(retained)) throw new Error("Account list changed while storing the credential");
				const added = {
					id: command.id,
					name: command.name.trim(),
					enabled: true,
					apiKeyEnv: ref
				};
				const result = await write({
					accounts: [...retained, added],
					...!retained.length && accountModeOf(value) === "single" ? {
						accountMode: "single",
						singleAccountId: added.id
					} : {},
					apiKeyEnv: retained.length ? accountRefOf(value) : ref
				});
				this.publishCredential(ref, parsed.value);
				return result;
			} catch (error) {
				await this.discardUnusedKey(connection, ref, parsed.value).catch(() => {
					this.logger.warn("llm-opencode-go: could not clean up an unused account credential");
				});
				throw error;
			}
		}
		const account = accountsOf(value).find((account) => account.apiKeyEnv === command.ref);
		if (!account) return "rejected";
		if (command.kind === "select-single-account") {
			if (accountModeOf(value) !== "single") return "rejected";
			return write({ singleAccountId: account.id });
		}
		if (command.kind === "set-account-enabled") {
			if (accountModeOf(value) === "single") return "rejected";
			return write({ accounts: accountsOf(value).map((entry) => entry.id === account.id ? {
				...entry,
				enabled: command.value
			} : entry) });
		}
		if (command.kind === "replace-key") {
			const parsed = normalizeApiKey(command.key);
			if (!parsed.ok) return "rejected";
			if (!(await credentials.describe(credentialRef(command.ref))).writable) return "rejected";
			if (!accountsOf(this.read(connection).value).some((entry) => entry.id === account.id && entry.apiKeyEnv === command.ref)) return "rejected";
			await credentials.set(credentialRef(command.ref), parsed.value);
			this.publishCredential(command.ref, parsed.value);
			return "applied";
		}
		if (command.kind === "remove") {
			let previous;
			if (ownsAccountCredential(account)) {
				const info = await credentials.describe(credentialRef(command.ref));
				if (info.configured && !info.writable) return "rejected";
				previous = await credentials.resolve(credentialRef(command.ref));
				if (!accountsOf(this.read(connection).value).some((entry) => entry.id === account.id && entry.apiKeyEnv === command.ref)) return "rejected";
				if (info.configured) await credentials.unset(credentialRef(command.ref));
			}
			try {
				row = this.read(connection);
				value = row.value;
				const current = accountsOf(value);
				if (!current.some((entry) => entry.id === account.id && entry.apiKeyEnv === command.ref)) throw new Error("Account changed while removing the credential");
				const accounts = current.filter((entry) => entry.id !== account.id);
				const currentRef = accountRefOf(value);
				const result = await write({
					accounts: [...accounts],
					...value.singleAccountId === account.id ? { singleAccountId: "" } : {},
					...!accounts.length ? { accountMode: accountModeOf(value) } : {},
					apiKeyEnv: accounts.some((entry) => entry.apiKeyEnv === currentRef) ? currentRef : accounts[0]?.apiKeyEnv ?? currentRef
				});
				this.health.forget(command.ref);
				return result;
			} catch (error) {
				if (previous) await this.restoreRemovedKey(connection, account, previous.value).catch(() => {
					this.logger.warn("llm-opencode-go: could not restore an account credential after a refused removal");
				});
				throw error;
			}
		}
		return write({ accounts: accountsOf(value).map((account) => account.apiKeyEnv === command.ref ? {
			...account,
			name: command.name.trim()
		} : account) });
	}
};
// src/host/accounts/sessions.ts
function accountIdentity(config) {
	return JSON.stringify([
		config.enabled,
		config.accountMode,
		config.singleAccountId,
		config.apiKeyEnv,
		config.accounts,
		config.baseURL,
		config.proxyURL,
		config.transport
	]);
}
var GoAccountManager = class {
	config;
	logger;
	health;
	onSessionSwitch;
	affinity;
	commands;
	generation = 0;
	signature = "";
	credentialGeneration = 0;
	settingsGeneration = 0;
	latestSeq = -1;
	notice;
	sessionRevision = 0;
	lastGateway;
	lastEnabled = /* @__PURE__ */ new Map();
	sessions = /* @__PURE__ */ new Map();
	watchers = /* @__PURE__ */ new Map();
	constructor(config, logger, health = new GoAccountHealth(), onSessionSwitch, affinity) {
		this.config = config;
		this.logger = logger;
		this.health = health;
		this.onSessionSwitch = onSessionSwitch;
		this.affinity = affinity;
		this.commands = new GoAccountCommands(logger, health, () => this.settingsChanged());
	}
	connect(settings, credentials) {
		return this.commands.connect(settings, credentials);
	}
	execute(command) {
		return this.commands.execute(command);
	}
	settingsChanged() {
		this.settingsGeneration++;
		this.capture();
	}
	evictSession(id) {
		this.health.load.removeSession(id);
		this.affinity?.forget(id);
		this.sessions.delete(id);
	}
	usableBinding(config, selection) {
		return enabledAccounts(config).find((entry) => entry.apiKeyEnv === selection.ref)?.id === selection.accountId && this.health.canRoute(config, selection.ref);
	}
	capture() {
		const config = this.config();
		const signature = JSON.stringify([
			accountIdentity(config),
			this.credentialGeneration,
			this.settingsGeneration
		]);
		const changed = signature !== this.signature;
		const single = accountModeOf(config) === "single";
		const enabled = changed || this.sessions.size > 0 ? config.accounts.filter((account) => account.enabled !== false) : void 0;
		const refs = enabled ? new Map(enabled.map((account) => [account.apiKeyEnv, account.id])) : void 0;
		if (changed) {
			this.signature = signature;
			this.generation++;
			this.notice = void 0;
			const gateway = accountGateway(config);
			for (const account of config.accounts) if (account.enabled === false) this.affinity?.forgetAccount(gateway, account);
			const previousGateway = this.lastGateway ?? gateway;
			for (const [ref, previous] of this.lastEnabled) if (refs.get(ref) !== previous.id) this.affinity?.forgetAccount(previousGateway, previous);
			this.lastGateway = gateway;
			this.lastEnabled = new Map(enabled.map((account) => [account.apiKeyEnv, {
				id: account.id,
				apiKeyEnv: account.apiKeyEnv
			}]));
		}
		const evicted = [];
		for (const [id, selection] of this.sessions) {
			if (refs.get(selection.ref) !== selection.accountId || !single && !this.health.canRoute(config, selection.ref)) {
				this.evictSession(id);
				evicted.push(id);
				continue;
			}
			if (changed) delete selection.notice;
		}
		if (changed) for (const id of this.watchers.keys()) this.publishSession(id, config);
		else for (const id of evicted) this.publishSession(id, config);
		return this.generation;
	}
	credentialChanged() {
		this.credentialGeneration++;
		this.capture();
	}
	lastSwitch() {
		this.capture();
		return this.notice;
	}
	readPool() {
		const config = this.config();
		const pool = this.health.pool(config);
		const gateway = accountGateway(config);
		const refs = pool.accounts.map((row) => row.ref);
		const loads = this.health.load.snapshot(refs).map((load, index) => ({
			...load,
			cooldown: this.health.cooldown(refs[index], gateway)
		}));
		const coolingRefs = refs.filter((ref, i) => loads[i].cooldown && pool.eligibleRefs.includes(ref));
		return {
			...pool,
			loads,
			coolingRefs
		};
	}
	bindPoolSession(sessionId, config = this.config()) {
		this.capture();
		if (accountModeOf(config) === "single") return {
			ref: enabledAccounts(config)[0]?.apiKeyEnv,
			revision: 0
		};
		const bound = this.sessions.get(sessionId);
		let evicted = false;
		if (bound) {
			if (this.usableBinding(config, bound)) return {
				ref: bound.ref,
				revision: bound.revision
			};
			this.evictSession(sessionId);
			evicted = true;
		}
		const gateway = accountGateway(config);
		const candidates = this.health.candidates(config, gateway);
		const saved = this.affinity?.restore(sessionId, gateway, config.accounts);
		const ref = saved && candidates.includes(saved) ? saved : candidates[0];
		if (!ref) {
			if (evicted) this.publishSession(sessionId, config);
			return { revision: 0 };
		}
		const route = {
			ref,
			revision: ++this.sessionRevision
		};
		const accountId = config.accounts.find((a) => a.apiKeyEnv === ref).id;
		this.sessions.set(sessionId, {
			...route,
			accountId,
			seq: -1
		});
		this.publishSession(sessionId, config);
		return route;
	}
	auxiliarySession(sessionId, config = this.config()) {
		this.capture();
		if (accountModeOf(config) === "single") return {
			ref: enabledAccounts(config)[0]?.apiKeyEnv,
			revision: 0
		};
		const bound = this.sessions.get(sessionId);
		if (bound && this.usableBinding(config, bound)) return {
			ref: bound.ref,
			revision: bound.revision
		};
		const saved = this.affinity?.restore(sessionId, accountGateway(config), config.accounts);
		return saved && this.health.canRoute(config, saved) ? {
			ref: saved,
			revision: 0
		} : { revision: 0 };
	}
	isSessionBound(sessionId) {
		this.capture();
		return accountModeOf(this.config()) !== "single" && this.sessions.has(sessionId);
	}
	isSessionCurrent(sessionId, revision) {
		this.capture();
		return (this.sessions.get(sessionId)?.revision ?? 0) === revision;
	}
	watchSession(sessionId, changed) {
		this.capture();
		const watchers = this.watchers.get(sessionId) ?? /* @__PURE__ */ new Set();
		watchers.add(changed);
		this.watchers.set(sessionId, watchers);
		return () => {
			if (watchers.delete(changed) && !watchers.size) this.watchers.delete(sessionId);
		};
	}
	publishSession(sessionId, config) {
		const watchers = this.watchers.get(sessionId);
		if (!watchers?.size) return;
		const { ref, notice, paused } = this.sessionState(sessionId, config);
		for (const watcher of [...watchers]) try {
			watcher({
				ref,
				...paused && { paused },
				...notice && { notice: { ...notice } }
			});
		} catch {
			this.logger.warn("llm-opencode-go: could not update a session subscriber");
		}
	}
	sessionAccount(sessionId, config = this.config()) {
		this.capture();
		return this.sessionState(sessionId, config);
	}
	sessionState(sessionId, config) {
		if (accountModeOf(config) === "single") {
			const ref = previewRefOf(config);
			return {
				ref,
				revision: 0,
				...!ref && { paused: true }
			};
		}
		const entry = this.sessions.get(sessionId);
		const selected = entry && this.usableBinding(config, entry) ? entry : void 0;
		const saved = !selected && this.affinity?.restore(sessionId, accountGateway(config), config.accounts);
		const preview = previewRefOf(config);
		const fallback = this.health.canRoute(config, preview) ? preview : enabledAccounts(config).find((account) => this.health.canRoute(config, account.apiKeyEnv))?.apiKeyEnv ?? preview;
		const ref = selected?.ref ?? (saved && this.health.canRoute(config, saved) ? saved : fallback);
		return {
			ref,
			revision: selected?.revision ?? 0,
			...selected?.ref === ref && selected.notice ? { notice: selected.notice } : {}
		};
	}
	selectSession(sessionId, ref) {
		const config = this.config();
		const account = config.accounts.find((account) => account.apiKeyEnv === ref);
		if (accountModeOf(config) === "single" || !account || !this.health.canRoute(config, ref)) throw new RemoteError("gateway/bad-request", "Unknown OpenCode Go account", {});
		this.capture();
		this.health.load.removeSession(sessionId);
		this.onSessionSwitch?.(sessionId);
		this.affinity?.save(sessionId, accountGateway(config), account);
		this.sessions.set(sessionId, {
			ref,
			accountId: account.id,
			revision: ++this.sessionRevision,
			seq: -1
		});
		this.publishSession(sessionId, config);
		return { ref };
	}
	removeSession(sessionId) {
		this.health.load.removeSession(sessionId);
		this.affinity?.forget(sessionId);
		if (this.sessions.delete(sessionId)) this.publishSession(sessionId, this.config());
	}
	settle(event) {
		if (event.generation !== this.capture()) return;
		const config = this.config();
		if (accountModeOf(config) === "single" || accountIdentity(config) !== accountIdentity(event.config) || !this.health.canRoute(config, event.ref) || event.credentialVersion !== void 0 && !this.health.isCurrent(event.ref, event.credentialVersion)) return;
		if (event.sessionId === void 0) {
			if (event.seq < this.latestSeq) return;
			this.latestSeq = event.seq;
			this.notice = event.notice;
			return;
		}
		const session = this.sessions.get(event.sessionId);
		if (!session || event.sessionRevision !== session.revision || event.seq < session.seq) return;
		const ref = event.notice && event.notice.reason !== "rate-limit" ? event.ref : session.ref;
		const account = config.accounts.find((entry) => entry.apiKeyEnv === ref);
		if (!account) return;
		this.sessions.set(event.sessionId, {
			ref,
			accountId: account.id,
			revision: ref !== session.ref ? ++this.sessionRevision : session.revision,
			seq: event.seq,
			notice: event.notice
		});
		this.affinity?.save(event.sessionId, accountGateway(config), account);
		if (session.ref !== ref || session.notice !== event.notice) this.publishSession(event.sessionId, config);
	}
};
async function* sessionStream(manager, id, signal) {
	if (signal.aborted) return;
	const { ref, notice, paused } = manager.sessionAccount(id);
	let pending = {
		ref,
		...paused && { paused },
		...notice && { notice }
	};
	let wake;
	const release = manager.watchSession(id, (value) => {
		pending = value;
		wake?.();
	});
	const abort = () => {
		release();
		wake?.();
	};
	signal.addEventListener("abort", abort, { once: true });
	try {
		while (!signal.aborted) {
			if (pending === void 0) {
				await new Promise((resolve) => {
					wake = resolve;
				});
				wake = void 0;
				continue;
			}
			const value = pending;
			pending = void 0;
			yield value;
		}
	} finally {
		signal.removeEventListener("abort", abort);
		if (!signal.aborted) release();
	}
}
// src/host/accounts/index.ts
function createGoAccountRouter(manager) {
	return {
		health: manager.health,
		capture: () => manager.capture(),
		session: (id, config, options) => {
			if (!options.purpose) return manager.bindPoolSession(id, config);
			return manager.auxiliarySession(id, config);
		},
		isSessionCurrent: (id, revision) => manager.isSessionCurrent(id, revision),
		settle: (event) => manager.settle(event)
	};
}
var GoAccountsService = class extends TypertRemoteService {
	options;
	lifetime = new AbortController();
	constructor(ctx, options) {
		super(ctx, "opencodeGoAccounts");
		this.options = options;
		ctx.effect(() => () => this.lifetime.abort());
	}
	execute(command) {
		this.requireOwner();
		return this.options.manager.execute(command);
	}
	readPool() {
		this.requireOwner();
		return this.options.manager.readPool();
	}
	followSession(sessionId, signal) {
		this.requireOwner();
		return sessionStream(this.options.manager, sessionId, AbortSignal.any([signal, this.lifetime.signal]));
	}
	selectSession(sessionId, ref) {
		this.requireOwner();
		return this.options.manager.selectSession(sessionId, ref);
	}
	requireOwner() {
		requireHostOwner(this.ctx, "OpenCode Go account access requires the host owner");
	}
};
// src/host/llm/adapter.ts
function assertGoProvider(provider) {
	if (provider !== "dsh-opencode-go") throw new LlmError("This provider cannot use the OpenCode Go route", "NO_ADAPTER");
}
function assertGoNetwork(snapshot, current) {
	if (snapshot.transport !== current.transport || accountGateway(snapshot) !== accountGateway(current) || assertProxyURL(snapshot.proxyURL) !== assertProxyURL(current.proxyURL)) throw new LlmError("OpenCode Go endpoint or proxy changed; prepare the model call again", "INVALID_PREPARED_CALL");
	if (!current.enabled) throw new LlmError("OpenCode Go is disabled", "NO_ADAPTER");
}
const SESSION_HEADER_PREFIX = "dsh-go-session-v1-";
function opencodeSessionValue(sessionId) {
	if (sessionId === void 0 || sessionId.length === 0) return randomUUID();
	if (!/[^\x21-\x7e]/.test(sessionId) && !sessionId.startsWith(SESSION_HEADER_PREFIX)) return sessionId;
	return SESSION_HEADER_PREFIX + createHash("sha256").update(sessionId, "utf16le").digest("base64url");
}
var OpencodeGoAdapter = class extends LlmAdapter {
	options;
	resolveCatalog;
	transport;
	ownsTransport;
	requestExecutor;
	accountHealth;
	poolRouter;
	callSeq = 0;
	badgeClock;
	badgeSchedules = [];
	constructor(options) {
		super();
		this.options = options;
		this.accountHealth = options.accountRouter?.health ?? new GoAccountHealth();
		this.poolRouter = options.accountRouter ?? createGoAccountRouter(new GoAccountManager(options.config, { warn: () => {} }, this.accountHealth));
		this.ownsTransport = options.transport === void 0;
		this.transport = options.transport ?? new ProxyTransport();
		this.requestExecutor = new OpencodeGoRequestExecutor(options, this.transport);
		if (options.catalog) this.resolveCatalog = options.catalog;
		else {
			const catalogs = new GoCatalogManager({
				transport: this.transport,
				onFallback: options.onFallback,
				onOmitted: options.onOmitted,
				onRefresh: options.onCatalogRefresh,
				onWarning: options.onCatalogWarning
			});
			this.resolveCatalog = (config) => catalogs.forConfig(config);
		}
	}
	imageRequestTarget(_provider, _model, image) {
		return imageTarget(image);
	}
	async dispose() {
		if (this.badgeClock !== void 0) clearTimeout(this.badgeClock);
		this.badgeClock = void 0;
		await Promise.all([this.ownsTransport ? this.transport.dispose() : Promise.resolve(), this.requestExecutor.dispose()]);
	}
	clearImageLimits(session) {
		this.requestExecutor.imageLimits.clearSession(opencodeSessionValue(session));
	}
	drainSession(session) {
		this.requestExecutor.inference.drainSession(opencodeSessionValue(session));
	}
	closeSession(session) {
		this.clearImageLimits(session);
		this.requestExecutor.inference.closeSession(opencodeSessionValue(session));
	}
	closeAccount(ref) {
		this.requestExecutor.inference.closeAccount(ref);
	}
	clearConnections() {
		this.requestExecutor.inference.clear();
	}
	syncConnections(config) {
		this.requestExecutor.inference.sync(config);
	}
	catalogOf(config) {
		return this.resolveCatalog(config);
	}
	providerInfo(provider) {
		return {
			id: provider,
			name: DISPLAY_NAME
		};
	}
	providerRetryPolicy(_provider) {
		const config = this.options.config();
		const policy = resolveRetryPolicy(resolveGoRetryPolicyInput(config.retryPolicy), "llm-opencode-go.retryPolicy");
		if (accountModeOf(config) !== "single") return policy;
		const codes = policy.mode === "always" ? RETRY_CODE_CHOICES : policy.retryableCodes;
		const retryableCodes = Object.freeze(codes.filter((code) => code !== "QUOTA"));
		return Object.freeze({
			...policy,
			mode: "normal",
			retryableCodes,
			maxRetries: policy.mode === "always" ? Number.MAX_SAFE_INTEGER : retryableCodes.length ? policy.maxRetries : 0
		});
	}
	async listModels(_provider) {
		const config = this.options.config();
		const snapshot = await this.catalogOf(config).snapshot();
		const listed = [...snapshot.models.values()].filter((model) => isModelEnabled({
			id: model.id,
			...snapshot.details.get(model.id)
		}, config));
		const badgeOf = this.badgePublisherOf(config, snapshot);
		this.armBadgeClock(badgeOf === void 0 ? [] : listed.map((model) => snapshot.details.get(model.id)?.pricingMultipliers));
		return listed.map((model) => ({
			provider: PROVIDER_ID,
			id: model.id,
			name: model.name,
			inputModalities: [...model.input],
			...badgeOf?.(model)
		}));
	}
	badgePublisherOf(config, snapshot) {
		if (config.showModelMultiplier === false) return void 0;
		const nowMs = Date.now();
		return (model) => {
			const badge = resolveModelCatalogBadge({
				model: catalogGoModel(snapshot, model),
				nowMs
			});
			return badge === void 0 ? void 0 : { badge };
		};
	}
	armBadgeClock(schedules) {
		if (this.badgeClock !== void 0) clearTimeout(this.badgeClock);
		this.badgeClock = void 0;
		if (schedules !== void 0) this.badgeSchedules = schedules;
		if (this.options.onBadgeStale === void 0) return;
		const next = nextCatalogMultiplierTransitionMs(this.badgeSchedules, Date.now());
		if (next === void 0) return;
		const clock = this.badgeClock = setTimeout(() => {
			if (this.badgeClock === clock) this.badgeClock = void 0;
			this.armBadgeClock();
			try {
				this.options.onBadgeStale?.();
			} catch {}
		}, Math.min(Math.max(1e3, next - Date.now() + 50), MAX_TIMER_DELAY_MS));
		clock.unref();
	}
	async resolveModel(_provider, model, signal) {
		const snapshot = await this.modelSnapshot(model, signal);
		return this.modelInfo(snapshot);
	}
	async modelSnapshot(model, signal, config = structuredClone(this.options.config())) {
		using preparation = deadline(signal, config.requestPreparationTimeoutMs ?? 6e4, "LLM_PREPARATION_TIMEOUT");
		let catalog;
		try {
			catalog = await this.catalogOf(config).forModel(model, preparation.signal);
		} catch (error) {
			if (timeoutOf(preparation.signal, "LLM_PREPARATION_TIMEOUT")) throw new LlmError("opencode-go discovery preparation timeout", "TIMEOUT", { cause: error });
			throw error;
		}
		const resolved = catalog.models.get(model);
		if (resolved === void 0) throw new LlmError(`opencode-go has no model "${model}"`, "UNKNOWN_MODEL");
		return {
			config,
			model: resolved,
			contextWindow: effectiveContextWindow(resolved.contextWindow, ownEntry(config.modelContextWindows, model)) ?? resolved.contextWindow
		};
	}
	async prepareCall(provider, model, signal) {
		assertGoProvider(provider);
		const snapshot = await this.modelSnapshot(model, signal);
		return {
			model: this.modelInfo(snapshot),
			stream: (options) => this.dispatch(options, snapshot)
		};
	}
	modelInfo(snapshot) {
		const { model, config } = snapshot;
		const efforts = model.efforts.map((id) => ({
			id: ReasoningEffortId(id),
			name: id
		}));
		const defaultEffort = modelDefaultEffortOf(model, config);
		return {
			provider: PROVIDER_ID,
			id: model.id,
			name: model.name,
			inputModalities: [...model.input],
			context: { contextWindow: snapshot.contextWindow },
			...efforts.length ? { reasoning: {
				efforts,
				...defaultEffort === void 0 ? {} : { defaultEffort: ReasoningEffortId(defaultEffort) }
			} } : {}
		};
	}
	stream(options) {
		return this.dispatch(options);
	}
	async *dispatch(options, prepared) {
		assertGoProvider(options.provider);
		if (prepared && options.model !== prepared.model.id) throw new LlmError("OpenCode Go model changed; prepare the model call again", "INVALID_PREPARED_CALL");
		const seq = ++this.callSeq;
		let routeConfig = structuredClone(this.options.config());
		const config = prepared?.config ?? routeConfig;
		const routeSessionId = options.sessionId === void 0 ? void 0 : String(options.sessionId) || void 0;
		const sessionId = opencodeSessionValue(routeSessionId);
		using whole = deadline(options.signal, config.requestTimeoutMs ?? 18e5, "LLM_REQUEST_TIMEOUT");
		try {
			whole.signal.throwIfAborted();
			assertGoNetwork(config, routeConfig);
			const snapshot = prepared ?? await this.modelSnapshot(options.model, whole.signal, config);
			whole.signal.throwIfAborted();
			routeConfig = structuredClone(this.options.config());
			assertGoNetwork(config, routeConfig);
			const generation = this.poolRouter.capture();
			const sessionAccount = routeSessionId ? this.poolRouter.session(routeSessionId, routeConfig, options) : void 0;
			const call = {
				...snapshot,
				generation,
				sessionId,
				routeSessionId,
				sessionAccount
			};
			const request = {
				...options,
				signal: whole.signal
			};
			yield* this.streamGoAccounts(request, call, routeConfig, seq);
		} catch (error) {
			if (error instanceof LlmError && (error.code === "AMBIGUOUS_DELIVERY" || error.code === "STREAM_CLOSED")) throw error;
			if (timeoutOf(whole.signal, "LLM_REQUEST_TIMEOUT")) throw new LlmError("opencode-go whole request timeout", "TIMEOUT", { cause: error });
			if (options.signal?.aborted) {
				yield {
					type: "finish",
					reason: {
						kind: "aborted",
						failure: {
							code: "ABORTED",
							message: "opencode-go request aborted by caller"
						}
					}
				};
				return;
			}
			throw error;
		}
	}
	async *streamGoAccounts(options, snapshot, routeConfig, seq) {
		const gateway = accountGateway(snapshot.config);
		const { sessionAccount: session, routeSessionId } = snapshot;
		const settle = !options.purpose;
		if (accountModeOf(routeConfig) === "single" && routeConfig.accounts.length && !routeConfig.accounts.some((account) => account.id === routeConfig.singleAccountId)) throw new LlmError("Select an account in OpenCode Go settings before sending a message", "MISSING_CREDENTIAL");
		const preferAllowance = accountModeOf(routeConfig) !== "single" && !isFreePrice(snapshot.model.price);
		const { preferred, roster, ordered } = accountCandidates(routeConfig, session, this.accountHealth.candidates(routeConfig, gateway, preferAllowance));
		const attemptedKeys = /* @__PURE__ */ new Set();
		let bestCooldown;
		let trace;
		let failure;
		const remaining = new Set(ordered);
		const deferred = /* @__PURE__ */ new Set();
		let usingDeferred = false;
		const check = (ref, version, fingerprint, replay = false) => {
			options.signal?.throwIfAborted();
			const current = this.options.config();
			assertGoNetwork(snapshot.config, current);
			if (accountModeOf(current) !== accountModeOf(routeConfig) || accountModeOf(current) === "single" && current.singleAccountId !== routeConfig.singleAccountId) throw new LlmError("OpenCode Go routing changed; prepare the model call again", "INVALID_PREPARED_CALL");
			if (session && session.revision > 0 && routeSessionId && !this.poolRouter.isSessionCurrent(routeSessionId, session.revision)) throw new LlmError("OpenCode Go session account changed; prepare the model call again", "INVALID_PREPARED_CALL");
			const live = current.accounts.find((account) => account.apiKeyEnv === ref);
			if (!live || roster.get(ref) !== live.id || !this.accountHealth.canRoute(current, ref) || version !== void 0 && !this.accountHealth.isCurrent(ref, version)) throw new GoAttemptSkipped("missing");
			const now = Date.now();
			const cooldown = this.accountHealth.cooldown(ref, gateway, now, fingerprint);
			if (cooldown) throw new GoAttemptSkipped({ cooldown });
			if (!replay && fingerprint && attemptedKeys.has(fingerprint)) throw new GoAttemptSkipped("duplicate");
			if (!replay && preferAllowance && !usingDeferred && this.accountHealth.load.exhausted(ref, now)) throw new GoAttemptSkipped("deferred");
		};
		while (remaining.size || deferred.size) {
			usingDeferred = !remaining.size;
			const active = usingDeferred ? deferred : remaining;
			const ref = preferred && active.has(preferred) ? preferred : this.accountHealth.order([...active], gateway, Date.now(), preferAllowance)[0];
			active.delete(ref);
			if (usingDeferred && ref === preferred) trace = void 0;
			let usage;
			let billed = false;
			let emitted = false;
			let outputStarted = false;
			let announced = false;
			const pendingBlocks = [];
			let fingerprint;
			let sent = false;
			let version;
			let retry = false;
			const reject = (failure, now) => {
				const reason = accountFallback({
					failure,
					emitted: emitted || outputStarted,
					billed,
					aborted: options.signal?.aborted === true
				});
				if (!reason) return false;
				const ttl = gatewayKeyRejectionTtlMs(failure);
				const current = this.options.config();
				if (version !== void 0 && ttl !== void 0 && sameAccountEndpoint(current, snapshot.config, ref, roster.get(ref))) this.accountHealth.remember(ref, version, gateway, ttl, reason, fingerprint, now);
				trace ??= {
					fromRef: ref,
					reason
				};
				return true;
			};
			const announce = () => {
				if (!settle || announced || options.signal?.aborted) return;
				announced = true;
				observe(() => this.poolRouter.settle(accountSettlement(snapshot, {
					seq,
					config: routeConfig,
					ref,
					credentialVersion: version
				}, ref !== preferred ? trace : void 0, Date.now())));
			};
			let release;
			try {
				check(ref);
				release = this.accountHealth.load.reserve(ref, settle ? routeSessionId : void 0);
				version = this.accountHealth.version(ref);
				const candidateVersion = version;
				for await (const chunk of this.requestExecutor.stream(options, {
					config: {
						...snapshot.config,
						accounts: routeConfig.accounts,
						apiKeyEnv: ref
					},
					model: snapshot.model,
					credentialVersion: candidateVersion,
					sessionId: snapshot.sessionId,
					checkApiKey: (key) => {
						fingerprint = credentialFingerprint(key);
						check(ref, candidateVersion, fingerprint);
						this.accountHealth.noteAttemptKey(ref, candidateVersion, fingerprint);
					},
					beforeSend: () => {
						check(ref, candidateVersion, fingerprint, sent);
						sent = true;
						if (fingerprint !== void 0) attemptedKeys.add(fingerprint);
					},
					onOutputStarted: () => {
						outputStarted = true;
					}
				})) {
					options.signal?.throwIfAborted();
					if (chunk.type === "usage") {
						const positive = hasPositiveUsage(chunk.usage);
						if (positive || !billed) usage = chunk;
						billed ||= positive;
						continue;
					}
					if (chunk.type === "finish") {
						const now = Date.now();
						if (chunk.reason.kind === "error" && reject(chunk.reason.failure, now)) {
							failure = preferFailure(failure, {
								chunk,
								usage
							}, now);
							retry = true;
							break;
						}
						if (chunk.reason.kind === "stop" || chunk.reason.kind === "tool-calls" || chunk.reason.kind === "max-tokens") announce();
						yield* pendingBlocks;
						if (usage) yield usage;
						yield chunk;
						return;
					}
					if (!emitted) {
						if (!hasGoOutput(chunk)) {
							pendingBlocks.push(chunk);
							continue;
						}
						announce();
						emitted = true;
						yield* pendingBlocks.splice(0);
					}
					yield chunk;
				}
				if (!retry) {
					yield* pendingBlocks;
					if (usage) yield usage;
					return;
				}
			} catch (error) {
				if (error instanceof LlmError && (error.code === "AMBIGUOUS_DELIVERY" || error.code === "STREAM_CLOSED")) throw error;
				options.signal?.throwIfAborted();
				if (error instanceof GoAttemptSkipped) {
					if (error.reason === "deferred") {
						deferred.add(ref);
						if (ref === preferred) trace ??= {
							fromRef: ref,
							reason: "quota"
						};
						continue;
					}
					if (typeof error.reason === "object") bestCooldown = preferCooldown(bestCooldown, error.reason.cooldown);
					if (ref === preferred && error.reason !== "duplicate") trace ??= {
						fromRef: ref,
						reason: error.reason === "missing" ? "credential" : error.reason.cooldown.reason
					};
					continue;
				}
				const now = Date.now();
				if (!(error instanceof LlmError) || !reject(error.failure, now)) {
					yield* pendingBlocks;
					if (usage) yield usage;
					throw error;
				}
				failure = preferFailure(failure, { error }, now);
			} finally {
				release?.();
			}
		}
		options.signal?.throwIfAborted();
		const result = finalAccountFailure(failure, bestCooldown, Date.now());
		if ("error" in result) throw result.error;
		if (result.usage) yield result.usage;
		yield result.chunk;
	}
	forgetRejectedKey(ref, credentialChanged = true) {
		if (!this.options.accountRouter) this.accountHealth.reconcile(this.options.config());
		if (credentialChanged) this.closeAccount(ref);
		this.accountHealth.forget(ref, credentialChanged);
	}
};
// src/host/session-usage.ts
const MAX_BY_MODEL = 64;
const MAX_TREE_DEPTH = 12;
const MAX_TREE_SESSIONS = 256;
const MAX_REPORT_BRANCHES = 64;
const MAX_REPORT_GAPS = 32;
const MAX_PERSISTED_CACHE_PER_SERVICE = 512;
const MAX_PARENT_MAP = 4096;
const MAX_UNPRICED_DETAIL_GAPS = 10;
const MAX_USAGE_INT = 864e13;
const CONTROL_CHARS_RE = /[\u0000-\u001f\u007f]/;
const VALID_MODES = /* @__PURE__ */ new Set([
	"one-shot",
	"continuable",
	"external",
	"unknown"
]);
const VALID_TASK_STATUSES = /* @__PURE__ */ new Set([
	"pending",
	"in_progress",
	"completed",
	"deleted"
]);
function emptyTotals() {
	return {
		requests: 0,
		inputTokens: 0,
		outputTokens: 0,
		cacheReadTokens: 0,
		cacheWriteTokens: 0,
		reasoningTokens: 0,
		tokens: 0
	};
}
function emptyBucket() {
	return {
		...emptyTotals(),
		costMicroCents: 0,
		peakExtraMicroCents: 0,
		hasPriced: false,
		costComplete: true
	};
}
function emptyFacts(seq = -1) {
	return {
		seq,
		inTurn: false,
		assistant: emptyTotals(),
		compaction: emptyTotals(),
		models: /* @__PURE__ */ new Map(),
		turns: /* @__PURE__ */ new Map(),
		turnCount: 0,
		catalog: /* @__PURE__ */ new Map(),
		team: {
			members: /* @__PURE__ */ new Map(),
			tasks: /* @__PURE__ */ new Map(),
			taskOrder: 0
		}
	};
}
function emptyGaps() {
	return {
		unpricedModels: /* @__PURE__ */ new Map(),
		missingUsage: 0,
		externalSubagent: 0,
		sessionUnavailable: 0,
		sessionCorrupt: 0,
		truncated: 0
	};
}
function isValidUsageText(value, max) {
	return typeof value === "string" && value.length > 0 && value.length <= max && !CONTROL_CHARS_RE.test(value);
}
function sanitizeText(value, max) {
	if (typeof value !== "string") return void 0;
	const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
	if (cleaned.length === 0) return void 0;
	return cleaned.length > max ? cleaned.slice(0, max) : cleaned;
}
function normalizeModelName(value) {
	if (isValidUsageText(value, 512)) return value;
	return sanitizeText(value, 512);
}
function normalizeEventTime(value) {
	if (typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= MAX_USAGE_INT) return Math.trunc(value);
	return Math.trunc(Date.now());
}
function isValidUsageInt(value) {
	return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 && value <= MAX_USAGE_INT;
}
function clampUsageInt(value) {
	if (Number.isNaN(value) || value <= 0) return 0;
	if (!Number.isFinite(value) || value >= MAX_USAGE_INT) return MAX_USAGE_INT;
	return Math.round(value);
}
function isOwnEvent(session, seq) {
	return typeof session.isOwnSeq === "function" ? session.isOwnSeq(seq) : true;
}
function usageOf(usage) {
	if (!usage || typeof usage !== "object" || Array.isArray(usage)) return void 0;
	const row = usage;
	const cacheReadRaw = row.cacheReadTokens ?? 0;
	const cacheWriteRaw = row.cacheWriteTokens ?? 0;
	if (!isValidUsageInt(row.inputTokens) || !isValidUsageInt(row.outputTokens) || !isValidUsageInt(cacheReadRaw) || !isValidUsageInt(cacheWriteRaw)) return;
	if (row.reasoningTokens !== void 0 && row.reasoningTokens !== null && !isValidUsageInt(row.reasoningTokens)) return;
	const inputTokens = row.inputTokens;
	const outputTokens = row.outputTokens;
	const cacheReadTokens = cacheReadRaw;
	const cacheWriteTokens = cacheWriteRaw;
	const reasoningTokens = isValidUsageInt(row.reasoningTokens) ? row.reasoningTokens : 0;
	const tokens = inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens;
	if (!Number.isSafeInteger(tokens) || tokens > MAX_USAGE_INT) return void 0;
	return {
		inputTokens,
		outputTokens,
		cacheReadTokens,
		cacheWriteTokens,
		reasoningTokens,
		tokens
	};
}
function addTotals(target, usage) {
	target.inputTokens = clampUsageInt(target.inputTokens + usage.inputTokens);
	target.outputTokens = clampUsageInt(target.outputTokens + usage.outputTokens);
	target.cacheReadTokens = clampUsageInt(target.cacheReadTokens + usage.cacheReadTokens);
	target.cacheWriteTokens = clampUsageInt(target.cacheWriteTokens + usage.cacheWriteTokens);
	target.reasoningTokens = clampUsageInt(target.reasoningTokens + usage.reasoningTokens);
	target.tokens = clampUsageInt(target.tokens + usage.tokens);
}
function addBucket(target, source) {
	target.requests = clampUsageInt(target.requests + source.requests);
	target.inputTokens = clampUsageInt(target.inputTokens + source.inputTokens);
	target.outputTokens = clampUsageInt(target.outputTokens + source.outputTokens);
	target.cacheReadTokens = clampUsageInt(target.cacheReadTokens + source.cacheReadTokens);
	target.cacheWriteTokens = clampUsageInt(target.cacheWriteTokens + source.cacheWriteTokens);
	target.reasoningTokens = clampUsageInt(target.reasoningTokens + source.reasoningTokens);
	target.tokens = clampUsageInt(target.tokens + source.tokens);
	if (source.hasPriced) {
		target.hasPriced = true;
		target.costMicroCents += source.costMicroCents;
		target.peakExtraMicroCents += source.peakExtraMicroCents;
	}
	if (!source.costComplete) target.costComplete = false;
}
function finalizeBucket(bucket) {
	const cost = bucket.hasPriced ? clampUsageInt(bucket.costMicroCents) : void 0;
	const rawPeak = bucket.hasPriced ? clampUsageInt(bucket.peakExtraMicroCents) : 0;
	const peak = cost !== void 0 && rawPeak > 0 ? Math.min(cost, rawPeak) : void 0;
	return {
		requests: clampUsageInt(bucket.requests),
		inputTokens: clampUsageInt(bucket.inputTokens),
		outputTokens: clampUsageInt(bucket.outputTokens),
		cacheReadTokens: clampUsageInt(bucket.cacheReadTokens),
		cacheWriteTokens: clampUsageInt(bucket.cacheWriteTokens),
		reasoningTokens: clampUsageInt(bucket.reasoningTokens),
		tokens: clampUsageInt(bucket.tokens),
		...cost === void 0 ? {} : { costMicroCents: cost },
		...peak === void 0 ? {} : { peakExtraMicroCents: peak },
		costComplete: bucket.costComplete
	};
}
function assistantIdentity(event) {
	if (event.type !== "assistant/message" || !event.data || typeof event.data !== "object") return void 0;
	const data = event.data;
	const message = data.message;
	if (!message || typeof message !== "object") return void 0;
	const source = message.source;
	if (!source || typeof source !== "object") return void 0;
	const modelSource = source;
	if (modelSource.kind !== "model" || modelSource.provider !== "dsh-opencode-go") return void 0;
	const model = normalizeModelName(modelSource.model);
	if (!model) return void 0;
	const turn = typeof data.turn === "number" && Number.isSafeInteger(data.turn) && data.turn >= 0 ? data.turn : 0;
	return {
		provider: PROVIDER_ID,
		model,
		turn,
		usage: usageOf(data.usage)
	};
}
function compactionIdentity(event) {
	if (event.type !== "compaction/summary" || !event.data || typeof event.data !== "object") return void 0;
	const data = event.data;
	if (data.provider !== "dsh-opencode-go") return void 0;
	const model = normalizeModelName(data.model);
	if (!model) return void 0;
	const usage = usageOf(data.usage);
	if (data.llmStreamCall !== true && usage === void 0) return void 0;
	return {
		provider: PROVIDER_ID,
		model,
		usage
	};
}
function parseCatalogEvent(event) {
	if (event.type !== "subagent/catalog" || !event.data || typeof event.data !== "object") return void 0;
	const data = event.data;
	const childId = isValidUsageText(data.childId, 512) ? data.childId : void 0;
	if (!childId) return void 0;
	const mode = typeof data.mode === "string" && VALID_MODES.has(data.mode) ? data.mode : "unknown";
	const childCreatedAt = typeof data.childCreatedAt === "number" && Number.isFinite(data.childCreatedAt) ? data.childCreatedAt : 0;
	const label = sanitizeText(data.label, 256);
	const name = sanitizeText(data.name, 256);
	return {
		childId,
		childCreatedAt,
		mode,
		...label === void 0 ? {} : { label },
		...name === void 0 ? {} : { name }
	};
}
function modelOf(facts, provider, modelName) {
	const key = provider + "\0" + modelName;
	let model = facts.models.get(key);
	if (!model) {
		model = {
			provider,
			model: modelName,
			assistant: emptyTotals(),
			compaction: emptyTotals(),
			assistantCalls: [],
			compactionCalls: []
		};
		facts.models.set(key, model);
	}
	return model;
}
function applyEvent(facts, event) {
	if (event.type === "turn/start") {
		facts.inTurn = true;
		return;
	}
	if (event.type === "turn/end") {
		facts.inTurn = false;
		return;
	}
	if (event.type === "assistant/message") {
		const identity = assistantIdentity(event);
		if (!identity) return;
		const time = normalizeEventTime(event.time);
		facts.startedAt ??= time;
		facts.assistant.requests = clampUsageInt(facts.assistant.requests + 1);
		let turn = facts.turns.get(identity.turn);
		if (!turn) {
			turn = {
				turn: identity.turn,
				requests: 0,
				tokens: 0
			};
			facts.turns.set(identity.turn, turn);
			facts.turnCount++;
		}
		turn.requests = clampUsageInt(turn.requests + 1);
		const model = modelOf(facts, identity.provider, identity.model);
		model.assistant.requests = clampUsageInt(model.assistant.requests + 1);
		if (identity.usage) {
			addTotals(facts.assistant, identity.usage);
			addTotals(model.assistant, identity.usage);
			turn.tokens = clampUsageInt(turn.tokens + identity.usage.tokens);
			model.assistantCalls.push({
				time,
				usage: identity.usage
			});
		}
		return;
	}
	if (event.type === "compaction/summary") {
		const identity = compactionIdentity(event);
		if (!identity) return;
		const time = normalizeEventTime(event.time);
		facts.startedAt ??= time;
		facts.compaction.requests = clampUsageInt(facts.compaction.requests + 1);
		const model = modelOf(facts, identity.provider, identity.model);
		model.compaction.requests = clampUsageInt(model.compaction.requests + 1);
		if (identity.usage) {
			addTotals(facts.compaction, identity.usage);
			addTotals(model.compaction, identity.usage);
			model.compactionCalls.push({
				time,
				usage: identity.usage
			});
		}
		return;
	}
	if (event.type === "subagent/catalog") {
		const entry = parseCatalogEvent(event);
		if (!entry) return;
		const existing = facts.catalog.get(entry.childId);
		if (!existing) facts.catalog.set(entry.childId, entry);
		else facts.catalog.set(entry.childId, {
			childId: existing.childId,
			childCreatedAt: entry.childCreatedAt || existing.childCreatedAt,
			mode: entry.mode !== "unknown" ? entry.mode : existing.mode,
			label: entry.label ?? existing.label,
			name: entry.name ?? existing.name
		});
		return;
	}
	if (event.type === "subagent/descriptor") {
		if (facts.descriptor !== void 0 || !event.data || typeof event.data !== "object") return;
		const data = event.data;
		const mode = typeof data.mode === "string" && VALID_MODES.has(data.mode) ? data.mode : void 0;
		const label = sanitizeText(data.label, 256);
		facts.descriptor = {
			...mode === void 0 ? {} : { mode },
			...label === void 0 ? {} : { label }
		};
		return;
	}
	if (event.type === "team/mode") {
		if (!event.data || typeof event.data !== "object") return;
		const data = event.data;
		if (typeof data.enabled === "boolean") facts.team.enabled = data.enabled;
		return;
	}
	if (event.type === "team/member") {
		if (!event.data || typeof event.data !== "object") return;
		const member = event.data.member;
		if (!member || typeof member !== "object" || Array.isArray(member)) return;
		const row = member;
		const id = isValidUsageText(row.id, 512) ? row.id : void 0;
		if (!id) return;
		const name = sanitizeText(row.name, 256);
		const description = sanitizeText(row.description, 256);
		facts.team.members.set(id, {
			...name === void 0 ? {} : { name },
			...description === void 0 ? {} : { description }
		});
		return;
	}
	if (event.type === "team/task") {
		if (!event.data || typeof event.data !== "object") return;
		const task = event.data.task;
		if (!task || typeof task !== "object" || Array.isArray(task)) return;
		const row = task;
		const id = typeof row.id === "string" && row.id.length > 0 && row.id.length <= 256 ? row.id : void 0;
		if (!id) return;
		const status = typeof row.status === "string" && VALID_TASK_STATUSES.has(row.status) ? row.status : void 0;
		if (!status) return;
		const revision = typeof row.revision === "number" && Number.isSafeInteger(row.revision) && row.revision >= 0 ? row.revision : -1;
		const existing = facts.team.tasks.get(id);
		if (existing && revision >= 0 && existing.revision > revision) return;
		const subject = sanitizeText(row.subject, 256) ?? existing?.subject ?? id;
		const ownerId = isValidUsageText(row.ownerId, 512) ? row.ownerId : void 0;
		const ownerName = sanitizeText(row.ownerName, 256);
		facts.team.tasks.set(id, {
			id,
			revision,
			subject,
			status,
			...ownerId === void 0 ? {} : { ownerId },
			...ownerName === void 0 ? {} : { ownerName },
			order: ++facts.team.taskOrder
		});
	}
}
function priced(value, price) {
	const input = value.inputTokens + value.cacheReadTokens + value.cacheWriteTokens;
	let rate = price;
	for (const tier of price.tiers ?? []) if (input > tier.inputTokensAbove) rate = tier;
	return (value.inputTokens * rate.input + value.cacheReadTokens * rate.cacheRead + value.cacheWriteTokens * rate.cacheWrite + value.outputTokens * rate.output) / 1e6 * 1e8;
}
function quoteCalls(calls, prev, rate, priceKey) {
	const quote = prev?.priceKey === priceKey ? prev : {
		priceKey,
		count: 0,
		microCents: 0,
		peakExtraMicroCents: 0
	};
	for (; quote.count < calls.length; quote.count++) {
		const { time, usage } = calls[quote.count];
		const breakdown = evaluateMultiplierBreakdown(rate.multipliers, time);
		const raw = priced(usage, rate.price);
		const datedCost = raw * breakdown.dated;
		const totalCost = raw * breakdown.total;
		quote.microCents += totalCost;
		if (breakdown.recurring > 1) quote.peakExtraMicroCents += totalCost - datedCost;
	}
	const cost = clampUsageInt(quote.microCents);
	return {
		quote,
		cost,
		peakExtra: Math.min(cost, clampUsageInt(quote.peakExtraMicroCents))
	};
}
function summarizeFacts(facts, priceOfModel) {
	const assistant = emptyBucket();
	const compaction = emptyBucket();
	assistant.requests = facts.assistant.requests;
	assistant.inputTokens = facts.assistant.inputTokens;
	assistant.outputTokens = facts.assistant.outputTokens;
	assistant.cacheReadTokens = facts.assistant.cacheReadTokens;
	assistant.cacheWriteTokens = facts.assistant.cacheWriteTokens;
	assistant.reasoningTokens = facts.assistant.reasoningTokens;
	assistant.tokens = facts.assistant.tokens;
	compaction.requests = facts.compaction.requests;
	compaction.inputTokens = facts.compaction.inputTokens;
	compaction.outputTokens = facts.compaction.outputTokens;
	compaction.cacheReadTokens = facts.compaction.cacheReadTokens;
	compaction.cacheWriteTokens = facts.compaction.cacheWriteTokens;
	compaction.reasoningTokens = facts.compaction.reasoningTokens;
	compaction.tokens = facts.compaction.tokens;
	let missingUsage = 0;
	const unpricedModels = /* @__PURE__ */ new Map();
	const modelRows = [];
	for (const model of facts.models.values()) {
		const aMissing = model.assistant.requests - model.assistantCalls.length;
		const cMissing = model.compaction.requests - model.compactionCalls.length;
		missingUsage += aMissing + cMissing;
		if (aMissing > 0) assistant.costComplete = false;
		if (cMissing > 0) compaction.costComplete = false;
		const rate = priceOfModel?.(model.model);
		let modelCost = 0;
		let modelPeak = 0;
		let modelHasPriced = false;
		if (!rate) {
			if (model.assistant.requests > 0) assistant.costComplete = false;
			if (model.compaction.requests > 0) compaction.costComplete = false;
			const unpricedCalls = model.assistant.requests + model.compaction.requests;
			if (unpricedCalls > 0) unpricedModels.set(model.model, (unpricedModels.get(model.model) ?? 0) + unpricedCalls);
		} else {
			const priceKey = JSON.stringify(rate);
			if (model.assistantCalls.length > 0) {
				const res = quoteCalls(model.assistantCalls, model.assistantQuote, rate, priceKey);
				model.assistantQuote = res.quote;
				assistant.hasPriced = true;
				assistant.costMicroCents += res.cost;
				assistant.peakExtraMicroCents += res.peakExtra;
				modelHasPriced = true;
				modelCost += res.cost;
				modelPeak += res.peakExtra;
			}
			if (model.compactionCalls.length > 0) {
				const res = quoteCalls(model.compactionCalls, model.compactionQuote, rate, priceKey);
				model.compactionQuote = res.quote;
				compaction.hasPriced = true;
				compaction.costMicroCents += res.cost;
				compaction.peakExtraMicroCents += res.peakExtra;
				modelHasPriced = true;
				modelCost += res.cost;
				modelPeak += res.peakExtra;
			}
		}
		const combinedTokens = clampUsageInt(model.assistant.tokens + model.compaction.tokens);
		const clampedModelCost = clampUsageInt(modelCost);
		const clampedPeak = Math.min(clampedModelCost, clampUsageInt(modelPeak));
		modelRows.push({
			sortTokens: combinedTokens,
			sortModel: model.model,
			row: {
				provider: model.provider,
				model: model.model,
				requests: clampUsageInt(model.assistant.requests + model.compaction.requests),
				inputTokens: clampUsageInt(model.assistant.inputTokens + model.compaction.inputTokens),
				outputTokens: clampUsageInt(model.assistant.outputTokens + model.compaction.outputTokens),
				cacheReadTokens: clampUsageInt(model.assistant.cacheReadTokens + model.compaction.cacheReadTokens),
				cacheWriteTokens: clampUsageInt(model.assistant.cacheWriteTokens + model.compaction.cacheWriteTokens),
				reasoningTokens: clampUsageInt(model.assistant.reasoningTokens + model.compaction.reasoningTokens),
				tokens: combinedTokens,
				...modelHasPriced ? { costMicroCents: clampedModelCost } : {},
				...modelHasPriced && clampedPeak > 0 ? { peakExtraMicroCents: clampedPeak } : {}
			}
		});
	}
	const total = emptyBucket();
	addBucket(total, assistant);
	addBucket(total, compaction);
	return {
		assistant,
		compaction,
		total,
		byModel: modelRows.sort((left, right) => right.sortTokens - left.sortTokens || left.sortModel.localeCompare(right.sortModel)).slice(0, MAX_BY_MODEL).map((entry) => entry.row),
		byTurn: [...facts.turns.values()].sort((left, right) => left.turn - right.turn).slice(-100).map((row) => ({ ...row })),
		turnCount: facts.turnCount,
		...facts.startedAt === void 0 ? {} : { startedAt: facts.startedAt },
		missingUsage,
		unpricedModels
	};
}
function recordSummaryGaps(gaps, summary) {
	gaps.missingUsage += summary.missingUsage;
	for (const [model, calls] of summary.unpricedModels.entries()) gaps.unpricedModels.set(model, (gaps.unpricedModels.get(model) ?? 0) + calls);
}
function buildGaps(acc) {
	const result = [];
	if (acc.unpricedModels.size > 0) {
		const entries = [...acc.unpricedModels.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
		const shown = entries.slice(0, MAX_UNPRICED_DETAIL_GAPS);
		for (const [model, count] of shown) {
			const detail = sanitizeText(model, 128);
			result.push({
				kind: "unpriced-model",
				count,
				...detail === void 0 ? {} : { detail }
			});
		}
		if (entries.length > MAX_UNPRICED_DETAIL_GAPS) result.push({
			kind: "unpriced-model",
			count: entries.length - MAX_UNPRICED_DETAIL_GAPS
		});
	}
	const simple = [
		["missing-usage", acc.missingUsage],
		["external-subagent", acc.externalSubagent],
		["session-unavailable", acc.sessionUnavailable],
		["session-corrupt", acc.sessionCorrupt],
		["truncated", acc.truncated]
	];
	for (const [kind, count] of simple) if (count > 0) result.push({
		kind,
		count
	});
	return result.slice(0, MAX_REPORT_GAPS);
}
function pickMemberTask(tasks) {
	if (tasks.length === 0) return void 0;
	const priority = (status) => status === "in_progress" ? 3 : status === "pending" ? 2 : status === "completed" ? 1 : 0;
	return [...tasks].sort((a, b) => priority(b.status) - priority(a.status) || b.order - a.order)[0];
}
function foldEventsIntoFacts(events, minSeq = 0) {
	const facts = emptyFacts(events.at(-1)?.seq ?? -1);
	let previous;
	for (const event of [...events].sort((left, right) => left.seq - right.seq)) {
		if (event.seq < minSeq || event.seq === previous) continue;
		applyEvent(facts, event);
		previous = event.seq;
	}
	return facts;
}
function lruSet(map, key, value, limit) {
	if (map.has(key)) map.delete(key);
	map.set(key, value);
	if (map.size > limit) {
		const oldest = map.keys().next().value;
		if (oldest !== void 0) map.delete(oldest);
	}
}
function isCorruptOrUnsupportedError(error) {
	if (!error || typeof error !== "object") return false;
	const name = error.name;
	return name === "SessionPersistenceCorruptionError" || name === "SessionFormatUnsupportedError";
}
var GoSessionUsageService = class extends TypertRemoteService {
	options;
	liveCache = /* @__PURE__ */ new WeakMap();
	persistedCaches = /* @__PURE__ */ new WeakMap();
	parentOf = /* @__PURE__ */ new Map();
	listeners = /* @__PURE__ */ new Map();
	lifetime = new AbortController();
	now;
	constructor(ctx, options) {
		super(ctx, "opencodeGoSessionUsage");
		this.options = options;
		this.now = options.now ?? Date.now;
		ctx.effect(() => () => this.lifetime.abort());
		ctx.on("session/event", (session, event) => {
			if (!isOwnEvent(session, event.seq)) return;
			const type = String(event.type);
			if (type === "assistant/message") {
				if (assistantIdentity(event)) this.notifyAncestors(session.id);
				return;
			}
			if (type === "compaction/summary") {
				if (compactionIdentity(event)) this.notifyAncestors(session.id);
				return;
			}
			if (type === "subagent/catalog") {
				const entry = parseCatalogEvent(event);
				if (entry && entry.mode !== "external") this.recordParent(entry.childId, session.id);
				this.notifyAncestors(session.id);
				return;
			}
			if (type === "team/mode" || type === "team/member" || type === "team/task") {
				this.notifyAncestors(session.id);
				return;
			}
			if (type === "turn/start" || type === "turn/end") {
				const parentId = this.parentOf.get(session.id) ?? (session.header?.origin === "subagent" && typeof session.header.parentSession === "string" ? session.header.parentSession : void 0);
				if (parentId) this.notifyAncestors(parentId);
			}
		});
		ctx.on("session/created", (session) => {
			const header = session.header;
			if (header?.origin === "subagent" && typeof header.parentSession === "string" && header.parentSession.length > 0) this.recordParent(session.id, header.parentSession);
			this.notifyAncestors(session.id);
		});
		ctx.on("session/disposed", (session) => {
			this.notifyAncestors(session.id);
		});
		ctx.on("opencode-go/prices-ready", () => {
			for (const listeners of this.listeners.values()) for (const notify of listeners) notify();
		});
	}
	recordParent(childId, parentId) {
		if (!childId || !parentId || childId === parentId) return;
		lruSet(this.parentOf, childId, parentId, MAX_PARENT_MAP);
	}
	notifyAncestors(startId) {
		let current = startId;
		const seen = /* @__PURE__ */ new Set();
		for (let depth = 0; current && depth <= 16; depth++) {
			if (seen.has(current)) break;
			seen.add(current);
			const listeners = this.listeners.get(current);
			if (listeners) for (const notify of listeners) notify();
			current = this.parentOf.get(current);
		}
	}
	changes(sessionId, signal) {
		requireHostOwner(this.ctx, "OpenCode Go usage updates require the host owner");
		return this.watch(sessionId, AbortSignal.any([signal, this.lifetime.signal]));
	}
	async *watch(id, signal) {
		if (signal.aborted) return;
		const listeners = this.listeners.get(id) ?? /* @__PURE__ */ new Set();
		this.listeners.set(id, listeners);
		let pending = true;
		let wake;
		const notify = () => {
			pending = true;
			wake?.();
		};
		const release = () => {
			if (listeners.delete(notify) && !listeners.size) this.listeners.delete(id);
			wake?.();
		};
		listeners.add(notify);
		signal.addEventListener("abort", release, { once: true });
		try {
			while (!signal.aborted) {
				if (!pending) {
					await new Promise((resolve) => {
						wake = resolve;
					});
					wake = void 0;
					continue;
				}
				pending = false;
				yield id;
			}
		} finally {
			signal.removeEventListener("abort", release);
			release();
		}
	}
	async loadLiveFacts(session) {
		const rawInherited = session.inheritedEventCount;
		const inherited = typeof rawInherited === "number" && Number.isSafeInteger(rawInherited) && rawInherited >= 0 ? rawInherited : 0;
		let facts = this.liveCache.get(session);
		if (facts === void 0 || facts.seq > session.seq) {
			facts = emptyFacts(inherited);
			this.liveCache.set(session, facts);
		}
		const end = session.seq;
		if (end > facts.seq) {
			const source = session;
			const from = facts.seq;
			const events = source.readEvents ? await source.readEvents(from, end) : session.snapshotEvents(from, end);
			for (const event of events) {
				if (event.seq < facts.seq || !isOwnEvent(session, event.seq)) continue;
				applyEvent(facts, {
					seq: event.seq,
					type: event.type,
					time: event.time,
					data: event.data
				});
			}
			facts.seq = Math.max(facts.seq, end);
		}
		return facts;
	}
	async loadPersistedFacts(id) {
		const persistence = this.options.sessionPersistence?.();
		if (persistence === void 0) return { status: "unavailable" };
		let stat;
		try {
			stat = await persistence.stat(id);
		} catch (error) {
			return isCorruptOrUnsupportedError(error) ? { status: "corrupt" } : { status: "unavailable" };
		}
		if (stat === void 0) return { status: "unavailable" };
		let cache = this.persistedCaches.get(persistence);
		if (!cache) {
			cache = /* @__PURE__ */ new Map();
			this.persistedCaches.set(persistence, cache);
		}
		const cached = cache.get(id);
		if (cached && cached.identity === persistence.identity && stat.revision !== void 0 && cached.revision === stat.revision) {
			lruSet(cache, id, cached, MAX_PERSISTED_CACHE_PER_SERVICE);
			return {
				status: "ok",
				facts: cached.facts,
				live: false,
				running: false
			};
		}
		let handle;
		try {
			handle = await persistence.open(id, "read");
			const inherited = typeof handle.inheritedEventCount === "number" && Number.isSafeInteger(handle.inheritedEventCount) && handle.inheritedEventCount >= 0 ? handle.inheritedEventCount : 0;
			const readResult = await handle.read(inherited);
			const facts = foldEventsIntoFacts(Array.isArray(readResult) ? readResult : readResult.events, inherited);
			lruSet(cache, id, {
				identity: persistence.identity,
				revision: stat.revision,
				facts
			}, MAX_PERSISTED_CACHE_PER_SERVICE);
			return {
				status: "ok",
				facts,
				live: false,
				running: false
			};
		} catch (error) {
			return isCorruptOrUnsupportedError(error) ? { status: "corrupt" } : { status: "unavailable" };
		} finally {
			if (handle !== void 0) try {
				await handle.close();
			} catch {}
		}
	}
	async loadNode(id, sessions) {
		const live = sessions?.get(id);
		if (live !== void 0) {
			const facts = await this.loadLiveFacts(live);
			return {
				status: "ok",
				facts,
				live: true,
				running: facts.inTurn || live.status === "running"
			};
		}
		return this.loadPersistedFacts(id);
	}
	discoverDirectChildren(parentId, facts, liveChildrenByParent) {
		const merged = /* @__PURE__ */ new Map();
		for (const entry of facts.catalog.values()) merged.set(entry.childId, entry);
		for (const liveChild of liveChildrenByParent.get(parentId) ?? []) {
			if (merged.has(liveChild.id)) continue;
			merged.set(liveChild.id, {
				childId: liveChild.id,
				childCreatedAt: liveChild.header?.createdAt ?? 0,
				mode: "unknown"
			});
		}
		return [...merged.values()];
	}
	indexLiveSubagents(sessions) {
		const byParent = /* @__PURE__ */ new Map();
		if (!sessions || typeof sessions.list !== "function") return byParent;
		for (const session of sessions.list()) {
			const header = session.header;
			if (header?.origin !== "subagent") continue;
			const parentId = header.parentSession;
			if (!isValidUsageText(session.id, 512) || !isValidUsageText(parentId, 512)) continue;
			this.recordParent(session.id, parentId);
			const list = byParent.get(parentId);
			if (list) list.push(session);
			else byParent.set(parentId, [session]);
		}
		return byParent;
	}
	async read(sessionId) {
		requireHostOwner(this.ctx, "OpenCode Go usage updates require the host owner", { allowInProcess: true });
		if (!isValidUsageText(sessionId, 512)) throw new RemoteError("gateway/bad-request", "Invalid OpenCode Go session id", {});
		const sessions = this.options.sessions();
		const persistence = this.options.sessionPersistence?.();
		if (sessions === void 0 && persistence === void 0) throw new RemoteError("gateway/internal", "The session store is unavailable in this deployment", {});
		const rootLoaded = await this.loadNode(sessionId, sessions);
		if (rootLoaded.status === "unavailable") throw new RemoteError("gateway/bad-request", "Unknown OpenCode Go session", {});
		if (rootLoaded.status === "corrupt") throw new RemoteError("gateway/internal", "Session log is unreadable or unsupported", {});
		const rootFacts = rootLoaded.facts;
		const priceOf = this.options.priceOf;
		const rootSummary = summarizeFacts(rootFacts, priceOf);
		const liveChildrenByParent = this.indexLiveSubagents(sessions);
		const gapAcc = emptyGaps();
		recordSummaryGaps(gapAcc, rootSummary);
		const taskTotal = emptyBucket();
		addBucket(taskTotal, rootSummary.total);
		const taskCompaction = emptyBucket();
		addBucket(taskCompaction, rootSummary.compaction);
		const teamTotal = emptyBucket();
		let teamMembers = 0;
		let teamSessions = 0;
		const subagentsTotal = emptyBucket();
		let subagentBranches = 0;
		let subagentSessions = 0;
		const visited = /* @__PURE__ */ new Set([sessionId]);
		let totalSessions = 1;
		let treeTruncated = false;
		const hasActiveTeamTasks = [...rootFacts.team.tasks.values()].some((task) => task.status !== "deleted");
		const teamActive = rootFacts.team.enabled === true || rootFacts.team.enabled === void 0 && (hasActiveTeamTasks || rootFacts.team.members.size > 0);
		const tasksByOwner = /* @__PURE__ */ new Map();
		if (teamActive) for (const task of rootFacts.team.tasks.values()) {
			if (task.status === "deleted" || !task.ownerId) continue;
			const list = tasksByOwner.get(task.ownerId);
			if (list) list.push(task);
			else tasksByOwner.set(task.ownerId, [task]);
		}
		const visitSubtree = async (child, depth) => {
			const own = emptyBucket();
			const subtree = emptyBucket();
			const compaction = emptyBucket();
			if (child.mode === "external") {
				own.costComplete = false;
				subtree.costComplete = false;
				gapAcc.externalSubagent++;
				return {
					own,
					subtree,
					compaction,
					sessionsCount: 0,
					descendantCount: 0,
					status: "external",
					mode: "external"
				};
			}
			if (visited.has(child.childId)) return {
				own,
				subtree,
				compaction,
				sessionsCount: 0,
				descendantCount: 0,
				status: "inactive",
				mode: child.mode
			};
			if (totalSessions >= MAX_TREE_SESSIONS) {
				own.costComplete = false;
				subtree.costComplete = false;
				gapAcc.truncated++;
				treeTruncated = true;
				return {
					own,
					subtree,
					compaction,
					sessionsCount: 0,
					descendantCount: 0,
					status: "missing",
					mode: child.mode
				};
			}
			visited.add(child.childId);
			const loaded = await this.loadNode(child.childId, sessions);
			if (loaded.status !== "ok") {
				own.costComplete = false;
				subtree.costComplete = false;
				if (loaded.status === "corrupt") gapAcc.sessionCorrupt++;
				else gapAcc.sessionUnavailable++;
				return {
					own,
					subtree,
					compaction,
					sessionsCount: 0,
					descendantCount: 0,
					status: "missing",
					mode: child.mode
				};
			}
			totalSessions++;
			const summary = summarizeFacts(loaded.facts, priceOf);
			recordSummaryGaps(gapAcc, summary);
			addBucket(own, summary.total);
			addBucket(subtree, summary.total);
			addBucket(compaction, summary.compaction);
			let sessionsCount = 1;
			let descendantCount = 0;
			const grandchildren = this.discoverDirectChildren(child.childId, loaded.facts, liveChildrenByParent);
			for (const grand of grandchildren) if (grand.mode !== "external") this.recordParent(grand.childId, child.childId);
			if (grandchildren.length > 0) {
				if (depth >= MAX_TREE_DEPTH) {
					subtree.costComplete = false;
					gapAcc.truncated += grandchildren.length;
					treeTruncated = true;
				} else for (const grand of grandchildren) {
					if (grand.mode !== "external" && visited.has(grand.childId)) continue;
					const sub = await visitSubtree(grand, depth + 1);
					addBucket(subtree, sub.subtree);
					addBucket(compaction, sub.compaction);
					sessionsCount += sub.sessionsCount;
					descendantCount += sub.sessionsCount > 0 ? sub.sessionsCount : 1;
				}
			}
			const mode = child.mode !== "unknown" ? child.mode : loaded.facts.descriptor?.mode && VALID_MODES.has(loaded.facts.descriptor.mode) ? loaded.facts.descriptor.mode : "unknown";
			return {
				own,
				subtree,
				compaction,
				sessionsCount,
				descendantCount,
				status: loaded.running ? "running" : "inactive",
				descriptor: loaded.facts.descriptor,
				mode
			};
		};
		const directChildren = this.discoverDirectChildren(sessionId, rootFacts, liveChildrenByParent);
		for (const child of directChildren) if (child.mode !== "external") this.recordParent(child.childId, sessionId);
		const allBranches = [];
		for (const child of directChildren) {
			const sub = await visitSubtree(child, 1);
			const ownerTasks = tasksByOwner.get(child.childId);
			const category = teamActive && (sub.mode === "continuable" || rootFacts.team.members.has(child.childId) || ownerTasks !== void 0 && ownerTasks.length > 0) ? "team" : "subagent";
			addBucket(taskTotal, sub.subtree);
			addBucket(taskCompaction, sub.compaction);
			if (category === "team") {
				teamMembers++;
				teamSessions += sub.sessionsCount;
				addBucket(teamTotal, sub.subtree);
			} else {
				subagentBranches++;
				subagentSessions += sub.sessionsCount;
				addBucket(subagentsTotal, sub.subtree);
			}
			const memberInfo = rootFacts.team.members.get(child.childId);
			const name = sanitizeText(child.name ?? memberInfo?.name, 256);
			const label = sanitizeText(child.label ?? sub.descriptor?.label ?? memberInfo?.description, 256);
			const pickedTask = ownerTasks ? pickMemberTask(ownerTasks) : void 0;
			const taskStatus = pickedTask && pickedTask.status !== "deleted" ? pickedTask.status : void 0;
			const taskTitle = pickedTask ? sanitizeText(pickedTask.subject, 256) : void 0;
			allBranches.push({
				sessionId: child.childId,
				...name === void 0 ? {} : { name },
				...label === void 0 ? {} : { label },
				mode: sub.mode,
				category,
				status: sub.status,
				...taskStatus === void 0 ? {} : { taskStatus },
				...taskTitle === void 0 ? {} : { taskTitle },
				descendantCount: sub.descendantCount,
				own: finalizeBucket(sub.own),
				subtree: finalizeBucket(sub.subtree),
				compaction: finalizeBucket(sub.compaction)
			});
		}
		const sortedBranches = [...allBranches].sort((left, right) => right.subtree.tokens - left.subtree.tokens || right.subtree.requests - left.subtree.requests || left.sessionId.localeCompare(right.sessionId));
		const branches = sortedBranches.length > MAX_REPORT_BRANCHES ? sortedBranches.slice(0, MAX_REPORT_BRANCHES) : sortedBranches;
		if (treeTruncated || gapAcc.externalSubagent > 0 || gapAcc.sessionUnavailable > 0 || gapAcc.sessionCorrupt > 0) taskTotal.costComplete = false;
		const mainAssistant = finalizeBucket(rootSummary.assistant);
		const mainCompaction = finalizeBucket(rootSummary.compaction);
		const mainTotal = finalizeBucket(rootSummary.total);
		const finalTaskTotal = finalizeBucket(taskTotal);
		const finalTaskCompaction = finalizeBucket(taskCompaction);
		const gaps = buildGaps(gapAcc);
		return parseSessionUsageReport({
			sessionId,
			generatedAt: normalizeEventTime(this.now()),
			...rootSummary.startedAt === void 0 ? {} : { startedAt: rootSummary.startedAt },
			requests: mainTotal.requests,
			turns: rootSummary.turnCount,
			totals: {
				requests: mainTotal.requests,
				inputTokens: mainTotal.inputTokens,
				outputTokens: mainTotal.outputTokens,
				cacheReadTokens: mainTotal.cacheReadTokens,
				cacheWriteTokens: mainTotal.cacheWriteTokens,
				reasoningTokens: mainTotal.reasoningTokens,
				tokens: mainTotal.tokens
			},
			byModel: rootSummary.byModel,
			byTurn: rootSummary.byTurn,
			...mainTotal.costMicroCents === void 0 ? {} : { costMicroCents: mainTotal.costMicroCents },
			...mainTotal.peakExtraMicroCents === void 0 ? {} : { peakExtraMicroCents: mainTotal.peakExtraMicroCents },
			costComplete: mainTotal.costComplete,
			main: {
				assistant: mainAssistant,
				compaction: mainCompaction,
				total: mainTotal
			},
			task: {
				total: finalTaskTotal,
				compaction: finalTaskCompaction,
				sessions: totalSessions,
				branchCount: directChildren.length
			},
			...teamMembers > 0 ? { team: {
				members: teamMembers,
				sessions: teamSessions,
				total: finalizeBucket(teamTotal)
			} } : {},
			...subagentBranches > 0 ? { subagents: {
				branches: subagentBranches,
				sessions: subagentSessions,
				total: finalizeBucket(subagentsTotal)
			} } : {},
			branches,
			gaps
		});
	}
};
// src/host/account-access.ts
function accountTransport(ctx, shared) {
	if (shared) return shared;
	const transport = new ProxyTransport();
	ctx.effect(() => () => transport.dispose());
	return transport;
}
var InvalidAccountProxy = class extends Error {};
function accountNetwork(options) {
	const baseURL = assertBaseURL(options.baseURL());
	try {
		return {
			baseURL,
			proxyURL: assertProxyURL(options.proxyURL?.())
		};
	} catch {
		throw new InvalidAccountProxy("The OpenCode proxy address is invalid");
	}
}
function sameNetwork(a, b) {
	return a?.baseURL === b.baseURL && a.proxyURL === b.proxyURL;
}
async function accountKey(resolve, signal) {
	try {
		const key = await waitWithSignal(resolve, signal);
		signal?.throwIfAborted();
		return key?.trim() && !/[\r\n\0]/.test(key) ? { key } : { missing: true };
	} catch (cause) {
		signal?.throwIfAborted();
		return {
			missing: !!cause && typeof cause === "object" && "code" in cause && cause.code === "MISSING_CREDENTIAL",
			cause
		};
	}
}
function temporaryStatus(status) {
	return status === 408 || status === 429 || status >= 500;
}
/**
* Coordinates per-account credential identities, rotation races, network
* invalidations, and disposal cancellation across host account services.
*/
var AccountIdentityRegistry = class {
	options;
	epoch = 0;
	seq = 0;
	_disposed = false;
	lifetime = new AbortController();
	identities = /* @__PURE__ */ new Map();
	refEpochs = /* @__PURE__ */ new Map();
	committedSeqs = /* @__PURE__ */ new Map();
	inFlight = /* @__PURE__ */ new Map();
	constructor(ctx, options) {
		this.options = options;
		ctx.on("credentials/reference-updated", (ref) => {
			this.forget(ref);
			if (options.forgetDefaultOnCredentialUpdate && (this.has("") || options.forgetDefaultOnCredentialUpdate())) this.forget("");
		});
		ctx.on("loader/volatile-update", () => this.invalidateChanged());
		ctx.on("settings/document-updated", (ns) => {
			if (ns === "opencode-go") this.invalidateChanged();
		});
		ctx.effect(() => () => {
			this._disposed = true;
			this.lifetime.abort(this.options.cancelled());
			for (const ref of [...this.identities.keys()]) this.forget(ref);
			this.refEpochs.clear();
			this.committedSeqs.clear();
			this.options.onDispose?.();
		});
	}
	get disposed() {
		return this._disposed;
	}
	has(ref) {
		return this.identities.has(ref) || this.refEpochs.has(ref);
	}
	isCurrent(identity) {
		return this.identities.get(identity.ref) === identity;
	}
	/** Exposed for diagnostics and tests verifying removed-account cleanup. */
	trackedRefCount() {
		return this.refEpochs.size;
	}
	forget(ref, expected) {
		if (expected === void 0) this.refEpochs.set(ref, ++this.epoch);
		const identity = this.identities.get(ref);
		if (identity && (expected === void 0 || identity === expected)) {
			this.identities.delete(ref);
			identity.controller.abort(this.options.cancelled(identity.source));
			this.options.onForget(identity);
		}
		this.pruneRef(ref);
	}
	invalidateChanged() {
		const refs = this.options.accountRefs?.();
		let current;
		try {
			current = this.options.network();
		} catch {}
		for (const [ref, identity] of [...this.identities]) if (ref && refs && !refs.includes(ref) || !sameNetwork(current, identity)) this.forget(ref);
		this.pruneRemovedRefs(refs);
	}
	async resolve(ref, signal) {
		signal?.throwIfAborted();
		if (this._disposed) throw this.options.cancelled();
		const key = ref ?? "";
		this.invalidateChanged();
		this.options.beforeResolve?.(ref);
		const network = this.options.network();
		const attempt = this.begin(key);
		const previous = this.identities.get(key);
		const resolveSignal = signal ? AbortSignal.any([signal, this.lifetime.signal]) : this.lifetime.signal;
		try {
			const credential = await accountKey(() => this.options.resolveApiKey(ref), resolveSignal);
			signal?.throwIfAborted();
			if (this._disposed) throw this.options.cancelled();
			if ("missing" in credential) {
				if (!this.isEpochCurrent(key, attempt)) throw this.options.cancelled(this.identities.get(key)?.source);
				if (this.isNewestPending(key, attempt)) {
					if (credential.missing) this.commit(key, attempt.seq);
					if (previous) this.forget(key, previous);
				}
				throw this.options.missingCredential(credential.missing, credential.cause);
			}
			try {
				this.options.verifyAfterResolve(ref, network);
			} catch (error) {
				this.invalidateChanged();
				if (previous && this.isNewestPending(key, attempt)) this.forget(key, previous);
				throw error;
			}
			if (!this.isEpochCurrent(key, attempt)) throw this.options.cancelled(this.identities.get(key)?.source);
			const { key: secret } = credential;
			let identity = this.identities.get(key);
			if (this.isSuperseded(key, attempt)) {
				if (identity && identity.key === secret && sameNetwork(identity, network)) return identity;
				throw this.options.cancelled(identity?.source);
			}
			this.commit(key, attempt.seq);
			if (identity?.key !== secret || !sameNetwork(identity, network)) {
				if (identity) this.forget(key, identity);
				identity = {
					ref: key,
					...network,
					key: secret,
					source: randomUUID(),
					controller: new AbortController()
				};
				this.identities.set(key, identity);
			}
			return identity;
		} finally {
			this.end(key);
		}
	}
	begin(ref) {
		const epoch = this.refEpochs.get(ref) ?? 0;
		if (!this.refEpochs.has(ref)) this.refEpochs.set(ref, epoch);
		this.inFlight.set(ref, (this.inFlight.get(ref) ?? 0) + 1);
		return {
			epoch,
			seq: ++this.seq
		};
	}
	end(ref) {
		const remaining = (this.inFlight.get(ref) ?? 1) - 1;
		if (remaining > 0) {
			this.inFlight.set(ref, remaining);
			return;
		}
		this.inFlight.delete(ref);
		this.pruneRef(ref);
	}
	isEpochCurrent(ref, attempt) {
		return (this.refEpochs.get(ref) ?? 0) === attempt.epoch;
	}
	isNewestPending(ref, attempt) {
		return this.isEpochCurrent(ref, attempt) && (this.committedSeqs.get(ref) ?? 0) < attempt.seq;
	}
	isSuperseded(ref, attempt) {
		return !this.isEpochCurrent(ref, attempt) || (this.committedSeqs.get(ref) ?? 0) > attempt.seq;
	}
	commit(ref, seq) {
		if (seq > (this.committedSeqs.get(ref) ?? 0)) this.committedSeqs.set(ref, seq);
	}
	pruneRemovedRefs(refs) {
		if (!refs) return;
		const active = new Set(refs);
		for (const ref of [...this.refEpochs.keys()]) if (ref && !active.has(ref)) this.pruneRef(ref, active);
	}
	pruneRef(ref, activeRefs) {
		if (this._disposed) return;
		if (this.identities.has(ref) || (this.inFlight.get(ref) ?? 0) > 0) return;
		if (!ref) return;
		const refs = activeRefs ?? (this.options.accountRefs ? new Set(this.options.accountRefs()) : void 0);
		if (refs && !refs.has(ref)) {
			this.refEpochs.delete(ref);
			this.committedSeqs.delete(ref);
		}
	}
};
// src/host/usage.ts
const USAGE_MAX_BYTES = 1048576;
var GoUsageService = class extends TypertRemoteService {
	options;
	pending = /* @__PURE__ */ new Map();
	identities;
	transport;
	constructor(ctx, options) {
		super(ctx, "opencodeGoUsage");
		this.options = options;
		this.transport = accountTransport(ctx, options.transport);
		this.identities = new AccountIdentityRegistry(ctx, {
			accountRefs: options.accountRefs,
			network: () => this.network(),
			resolveApiKey: (ref) => options.resolveApiKey(ref),
			cancelled: (source) => this.cancelled(source),
			missingCredential: (missing, cause) => new RemoteError("opencode-go/usage-unavailable", missing ? "OpenCode Go API key is not configured" : "Could not resolve the OpenCode Go API key", {
				retryable: !missing,
				retainPrevious: false,
				...missing ? { missingCredential: true } : {}
			}, { cause }),
			verifyAfterResolve: (ref, network) => {
				let currentNetwork;
				try {
					currentNetwork = this.network();
				} catch {}
				if (!sameNetwork(currentNetwork, network) || ref && options.accountRefs && !options.accountRefs().includes(ref)) throw new RemoteError("opencode-go/usage-unavailable", "The OpenCode account or connection changed", {
					retryable: true,
					retainPrevious: false
				});
			},
			forgetDefaultOnCredentialUpdate: () => !options.activeRef,
			onForget: (identity) => {
				this.pending.delete(identity.source);
			},
			onDispose: () => {
				this.pending.clear();
			}
		});
	}
	cancelled(source) {
		return new RemoteError("opencode-go/usage-unavailable", "The OpenCode Go usage request was superseded by an account, credential or connection change; retry it", {
			retryable: true,
			retainPrevious: false,
			...source ? { source } : {}
		});
	}
	network() {
		try {
			return accountNetwork(this.options);
		} catch (error) {
			const message = error instanceof InvalidAccountProxy ? error.message : error instanceof Error && error.message.startsWith("llm-opencode-go: baseURL") ? error.message : "The OpenCode Go gateway address is invalid";
			throw new RemoteError("opencode-go/usage-unavailable", message, {
				retryable: false,
				retainPrevious: false
			}, { cause: error });
		}
	}
	async read() {
		requireHostOwner(this.ctx, "OpenCode Go usage access requires the host owner", { allowInProcess: true });
		try {
			const usage = await this.readRef(this.options.activeRef?.());
			const lastSwitch = this.options.lastSwitch?.();
			return lastSwitch ? {
				...usage,
				lastSwitch
			} : usage;
		} catch (error) {
			const lastSwitch = this.options.lastSwitch?.();
			if (lastSwitch && error instanceof RemoteError && error.code === "opencode-go/usage-unavailable") throw new RemoteError("opencode-go/usage-unavailable", error.message, {
				...error.details,
				lastSwitch
			}, { cause: error });
			throw error;
		}
	}
	async readAccount(ref) {
		requireHostOwner(this.ctx, "OpenCode Go usage access requires the host owner", { allowInProcess: true });
		if (!this.options.accountRefs?.().includes(ref)) throw new RemoteError("gateway/bad-request", "Unknown OpenCode Go account", {});
		return this.readRef(ref);
	}
	async readRef(ref) {
		const identity = await this.identities.resolve(ref);
		const { source } = identity;
		const shared = this.pending.get(source);
		if (shared) {
			const usage = await shared;
			if (this.identities.disposed || identity.controller.signal.aborted) throw this.cancelled(source);
			return usage;
		}
		const pending = this.fetchUsage(identity);
		pending.catch(() => {});
		this.pending.set(source, pending);
		try {
			const usage = await pending;
			if (this.identities.disposed || identity.controller.signal.aborted) throw this.cancelled(source);
			if (ref && this.identities.isCurrent(identity)) this.options.onUsage?.(ref, identity.key, identity.baseURL, usage);
			return usage;
		} finally {
			if (this.pending.get(source) === pending) this.pending.delete(source);
		}
	}
	async fetchUsage({ baseURL, key, source, proxyURL, controller }) {
		const endpoint = diagnosticURL(`${baseURL}/usage`);
		const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(1e4)]);
		let result;
		try {
			result = await fetchJsonResponse(`${baseURL}/usage`, {
				headers: {
					...attributionHeaders(),
					Authorization: `Bearer ${key}`,
					Accept: "application/json"
				},
				signal,
				redirect: "error"
			}, USAGE_MAX_BYTES, "identity", this.transport.forProxy(proxyURL), (response) => readUsageError(response, {
				apiKey: key,
				baseURL,
				proxyURL,
				signal
			}));
		} catch (error) {
			if (controller.signal.aborted) {
				const reason = controller.signal.reason;
				throw reason instanceof RemoteError ? reason : this.cancelled(source);
			}
			const invalid = error instanceof SyntaxError || error instanceof RangeError;
			const detail = error instanceof SyntaxError ? "invalid JSON response" : error instanceof RangeError ? `response exceeds the ${USAGE_MAX_BYTES} byte limit` : transportFailure(error);
			throw new RemoteError("opencode-go/usage-unavailable", `Could not read ${endpoint}: ${detail}`, {
				retryable: true,
				retainPrevious: !invalid,
				source
			}, { cause: error });
		}
		if (controller.signal.aborted) {
			const reason = controller.signal.reason;
			throw reason instanceof RemoteError ? reason : this.cancelled(source);
		}
		const { response, body } = result;
		if (!response.ok) {
			const temporary = temporaryStatus(response.status);
			const hint = response.status === 403 ? ". Check your API key and Go subscription permissions." : "";
			const reason = typeof body === "string" && body ? ` Upstream: ${body}` : "";
			throw new RemoteError("opencode-go/usage-unavailable", `OpenCode Go usage unavailable (HTTP ${response.status})${hint}${reason}`, {
				retryable: temporary,
				retainPrevious: temporary,
				source
			});
		}
		try {
			const usage = parseGoUsage(body && typeof body === "object" ? body.usage : void 0);
			delete usage.lastSwitch;
			if (this.identities.disposed || controller.signal.aborted) throw this.cancelled(source);
			return {
				...usage,
				source
			};
		} catch (error) {
			if (error instanceof RemoteError) throw error;
			throw new RemoteError("opencode-go/usage-unavailable", "Invalid OpenCode Go usage response", {
				retryable: true,
				retainPrevious: false,
				source
			}, { cause: error });
		}
	}
};
// src/host/analytics.ts
const ANALYTICS_MAX_BYTES = 16777216;
const CACHE_MS = 3e4;
const REQUEST_TIMEOUT_MS = 3e4;
const CONSOLE_ORIGIN = "https://opencode.ai";
const DAY_MS = 864e5;
const CSV_COLUMNS = [
	"day",
	"user_type",
	"user_id",
	"user_name",
	"provider",
	"model",
	"requests",
	"input_tokens",
	"output_tokens",
	"cache_read_tokens",
	"cache_write_5m_tokens",
	"cache_write_1h_tokens",
	"cost_micro_cents",
	"cost_usd"
];
function invalidCsv() {
	throw new SyntaxError("Invalid official usage CSV");
}
function csvRecords(raw) {
	const csv = raw.replace(/^\uFEFF/, "");
	if (!csv || csv.includes("\0")) return invalidCsv();
	const records = [];
	let row = [];
	let field = "";
	let state = "start";
	let ended = false;
	for (let index = 0; index < csv.length; index++) {
		const char = csv[index];
		ended = false;
		if (state === "quoted") {
			if (char === "\"") {
				if (csv[index + 1] === "\"") {
					field += "\"";
					index++;
				} else state = "closed";
			} else field += char;
			continue;
		}
		if (char === ",") {
			row.push(field);
			field = "";
			state = "start";
			continue;
		}
		if (char === "\r" || char === "\n") {
			if (char === "\r") {
				if (csv[index + 1] !== "\n") return invalidCsv();
				index++;
			}
			row.push(field);
			if (row.some((value) => value !== "")) records.push(row);
			row = [];
			field = "";
			state = "start";
			ended = true;
			continue;
		}
		if (state === "closed") return invalidCsv();
		if (char === "\"") {
			if (state !== "start") return invalidCsv();
			state = "quoted";
		} else {
			field += char;
			state = "bare";
		}
	}
	if (state === "quoted") return invalidCsv();
	if (!ended) {
		row.push(field);
		if (row.some((value) => value !== "")) records.push(row);
	}
	return records;
}
function exactInteger(value) {
	if (!/^\d{1,100}$/.test(value)) return invalidCsv();
	return BigInt(value);
}
function zero() {
	return {
		requests: 0n,
		inputTokens: 0n,
		outputTokens: 0n,
		cacheReadTokens: 0n,
		cacheWrite5mTokens: 0n,
		cacheWrite1hTokens: 0n,
		cacheWriteTokens: 0n,
		tokens: 0n,
		costMicroCents: 0n
	};
}
function add(target, value) {
	for (const field of ANALYTICS_TOTAL_FIELDS) target[field] += value[field];
}
function strings(value) {
	return Object.fromEntries(ANALYTICS_TOTAL_FIELDS.map((field) => [field, value[field].toString()]));
}
function parseCsv(csv) {
	const [header, ...records] = csvRecords(csv);
	if (!header || header.length !== CSV_COLUMNS.length || new Set(header).size !== header.length || CSV_COLUMNS.some((column) => !header.includes(column))) return invalidCsv();
	const columns = Object.fromEntries(header.map((column, index) => [column, index]));
	return records.map((fields) => {
		if (fields.length < header.length) return invalidCsv();
		const get = (column) => fields[columns[column]];
		const day = get("day");
		const provider = get("provider");
		const model = get("model");
		if (!validReleaseDate(day) || !provider.trim() || !model.trim() || provider.length > 1024 || model.length > 1024 || /[\u0000-\u001f\u007f]/.test(provider + model)) return invalidCsv();
		const totals = {
			requests: exactInteger(get("requests")),
			inputTokens: exactInteger(get("input_tokens")),
			outputTokens: exactInteger(get("output_tokens")),
			cacheReadTokens: exactInteger(get("cache_read_tokens")),
			cacheWrite5mTokens: exactInteger(get("cache_write_5m_tokens")),
			cacheWrite1hTokens: exactInteger(get("cache_write_1h_tokens")),
			cacheWriteTokens: 0n,
			tokens: 0n,
			costMicroCents: exactInteger(get("cost_micro_cents"))
		};
		totals.cacheWriteTokens = totals.cacheWrite5mTokens + totals.cacheWrite1hTokens;
		totals.tokens = totals.inputTokens + totals.outputTokens + totals.cacheReadTokens + totals.cacheWriteTokens;
		return {
			day,
			provider,
			model,
			totals
		};
	});
}
function utcDay(now) {
	return new Date(now).toISOString().slice(0, 10);
}
function rangeOf(period, now) {
	const days = period === "today" ? 1 : Number(period.slice(0, -1));
	return {
		from: Math.floor(now / DAY_MS) * DAY_MS - (days - 1) * DAY_MS,
		to: now
	};
}
function aggregate(data, query) {
	const totals = zero();
	const models = /* @__PURE__ */ new Map();
	const range = rangeOf(query.range, data.generatedAt);
	const days = /* @__PURE__ */ new Map();
	if (query.includeDays) for (let time = range.from; time <= range.to; time += DAY_MS) days.set(utcDay(time), zero());
	const from = utcDay(range.from);
	for (const row of data.rows) {
		if (row.day < from || row.day > data.day) continue;
		add(totals, row.totals);
		if (query.includeDays) add(days.get(row.day), row.totals);
		const id = JSON.stringify([row.provider, row.model]);
		let model = models.get(id);
		if (!model) {
			model = {
				provider: row.provider,
				model: row.model,
				totals: zero()
			};
			models.set(id, model);
		}
		add(model.totals, row.totals);
	}
	return {
		accountRef: query.accountRef,
		source: data.source,
		generatedAt: data.generatedAt,
		period: query.range,
		range,
		timeZone: "UTC",
		totals: strings(totals),
		...query.includeDays ? { byDay: [...days].map(([day, value]) => ({
			day,
			...strings(value)
		})) } : {},
		byModel: [...models.values()].sort((a, b) => a.totals.costMicroCents > b.totals.costMicroCents ? -1 : a.totals.costMicroCents < b.totals.costMicroCents ? 1 : a.provider.localeCompare(b.provider) || a.model.localeCompare(b.model)).map((row) => ({
			provider: row.provider,
			model: row.model,
			...strings(row.totals)
		}))
	};
}
var GoAnalyticsService = class extends TypertRemoteService {
	options;
	cache = /* @__PURE__ */ new Map();
	pending = /* @__PURE__ */ new Map();
	identities;
	transport;
	constructor(ctx, options) {
		super(ctx, "opencodeGoAnalytics");
		this.options = options;
		this.transport = accountTransport(ctx, options.transport);
		this.identities = new AccountIdentityRegistry(ctx, {
			accountRefs: options.accountRefs,
			network: () => this.network(),
			resolveApiKey: (ref) => options.resolveApiKey(ref),
			cancelled: (source) => this.cancelled(source),
			missingCredential: (missing) => this.failure(missing ? "missing-credential" : "credential-unavailable", missing ? "The selected OpenCode account has no API key" : "Could not resolve the selected OpenCode account API key", !missing, void 0, false),
			beforeResolve: (ref) => {
				if (!ref || !options.accountRefs().includes(ref)) throw this.failure("unknown-account", "The selected OpenCode account no longer exists", false);
			},
			verifyAfterResolve: (ref, network) => {
				this.assertCurrentNetwork(network);
				if (!ref || !options.accountRefs().includes(ref)) throw this.failure("unknown-account", "The selected OpenCode account no longer exists", false);
			},
			onForget: (identity) => {
				for (const period of [
					"7d",
					"30d",
					"90d"
				]) {
					const key = identity.source + ":" + period;
					this.cache.delete(key);
					this.pending.delete(key);
				}
			},
			onDispose: () => {
				this.cache.clear();
				this.pending.clear();
			}
		});
	}
	async read(raw, signal) {
		requireHostOwner(this.ctx, "OpenCode Go analytics access requires the host owner", { allowInProcess: true });
		let query;
		try {
			query = parseAnalyticsQuery(raw);
		} catch {
			throw this.failure("invalid-query", "Invalid official usage history query", false);
		}
		return aggregate(await this.dataset(query, signal), query);
	}
	failure(reason, message, retryable, source, retainPrevious = retryable) {
		return new RemoteError("opencode-go/analytics-unavailable", message, {
			reason,
			retryable,
			retainPrevious,
			...source ? { source } : {}
		});
	}
	cancelled(source) {
		return this.failure("network", "The official usage history request was superseded by an account, credential or connection change; retry it", true, source, false);
	}
	network() {
		try {
			const network = accountNetwork(this.options);
			if (new URL(network.baseURL).origin === CONSOLE_ORIGIN) return network;
		} catch (error) {
			if (error instanceof InvalidAccountProxy) throw this.failure("invalid-proxy", error.message, false);
		}
		throw this.failure("unsupported-gateway", "Official usage history is only available with the official OpenCode gateway", false);
	}
	assertCurrentNetwork(identity) {
		if (!sameNetwork(this.network(), identity)) throw this.failure("network", "The OpenCode connection changed; retry the usage history request", true, identity.source, false);
	}
	async dataset(query, signal) {
		const identity = await this.identities.resolve(query.accountRef, signal);
		signal?.throwIfAborted();
		const now = this.options.now?.() ?? Date.now();
		const period = query.range === "today" ? "7d" : query.range;
		const key = identity.source + ":" + period;
		const day = utcDay(now);
		for (const [id, cached] of this.cache) if (day !== cached.day || now < cached.generatedAt || now - cached.generatedAt >= CACHE_MS) this.cache.delete(id);
		const cached = this.cache.get(key);
		if (!query.refresh && cached) return cached;
		const pending = this.pending.get(key);
		if (!query.refresh && pending?.day === day) {
			pending.shared = true;
			return waitWithSignal(() => pending.promise, signal);
		}
		this.cache.delete(key);
		const controller = new AbortController();
		const request = AbortSignal.any([controller.signal, identity.controller.signal]);
		const promise = this.fetchDataset(identity, period, now, request).then((data) => {
			if (!this.identities.disposed && !identity.controller.signal.aborted && this.pending.get(key)?.promise === promise) this.cache.set(key, data);
			return data;
		}).finally(() => {
			if (this.pending.get(key)?.promise === promise) this.pending.delete(key);
		});
		promise.catch(() => {});
		const task = {
			promise,
			day,
			shared: false
		};
		this.pending.set(key, task);
		try {
			return await waitWithSignal(() => promise, signal);
		} finally {
			if (signal?.aborted && !task.shared) {
				if (this.pending.get(key) === task) this.pending.delete(key);
				controller.abort();
			}
		}
	}
	async fetchDataset(identity, period, now, caller) {
		const signal = AbortSignal.any([caller, AbortSignal.timeout(REQUEST_TIMEOUT_MS)]);
		const url = CONSOLE_ORIGIN + "/console/api/v2/usage/export?range=" + period;
		const fetcher = this.options.fetch ?? this.transport.forProxy(identity.proxyURL) ?? globalThis.fetch;
		let response;
		try {
			response = await waitWithSignal(async () => {
				this.assertCurrentNetwork(identity);
				if (!this.options.accountRefs().includes(identity.ref)) throw this.failure("unknown-account", "The selected OpenCode account no longer exists", false);
				const result = await fetcher(url, {
					method: "GET",
					headers: {
						...attributionHeaders(),
						Authorization: "Bearer " + identity.key,
						Accept: "text/csv",
						"Accept-Encoding": "identity"
					},
					redirect: "error",
					signal
				});
				if (signal.aborted) {
					result.body?.cancel().catch(() => {});
					signal.throwIfAborted();
				}
				return result;
			}, signal);
			if (!response.ok) {
				const reason = await readUsageError(response, {
					apiKey: identity.key,
					baseURL: identity.baseURL,
					proxyURL: identity.proxyURL,
					signal
				});
				signal.throwIfAborted();
				const retryable = temporaryStatus(response.status);
				throw this.failure(response.status === 401 || response.status === 403 ? "permission-denied" : "upstream", "Official usage history unavailable (HTTP " + response.status + ")" + (reason ? ": " + reason : ""), retryable, identity.source);
			}
			if (!/^text\/csv(?:\s*;|$)/i.test(response.headers.get("content-type") ?? "")) {
				response.body?.cancel().catch(() => {});
				throw new SyntaxError("Expected CSV");
			}
			if (!response.body) throw new SyntaxError("Missing CSV");
			const bytes = await readBoundedBody(response, ANALYTICS_MAX_BYTES, signal);
			const rows = parseCsv(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
			signal.throwIfAborted();
			if (this.identities.disposed) throw this.cancelled(identity.source);
			return {
				rows,
				generatedAt: now,
				day: utcDay(now),
				source: identity.source
			};
		} catch (error) {
			caller.throwIfAborted();
			if (error instanceof RemoteError) throw error;
			if (signal.aborted) throw this.failure("timeout", "Official usage history request timed out", true, identity.source);
			const invalid = error instanceof SyntaxError || error instanceof RangeError || error instanceof TypeError && "code" in error && error.code === "ERR_ENCODING_INVALID_ENCODED_DATA";
			throw this.failure(invalid ? "invalid-response" : "network", invalid ? "Official usage history returned invalid or oversized CSV" : "Could not read official usage history: " + transportFailure(error), !invalid, identity.source);
		} finally {
			response?.body?.cancel().catch(() => {});
		}
	}
};
// src/shared/formatters.ts
const numberFormatters = /* @__PURE__ */ new Map();
function getNumberFormat(locale, compact = false) {
	const key = `${locale ?? ""}:${compact ? "compact" : "standard"}`;
	let fmt = numberFormatters.get(key);
	if (!fmt) {
		fmt = new Intl.NumberFormat(locale, compact ? {
			notation: "compact",
			maximumFractionDigits: 1
		} : {});
		numberFormatters.set(key, fmt);
	}
	return fmt;
}
function getMoneyFormat(locale, digits = 2) {
	const key = `${locale ?? ""}:money:${digits}`;
	let fmt = numberFormatters.get(key);
	if (!fmt) {
		fmt = new Intl.NumberFormat(locale, {
			style: "currency",
			currency: "USD",
			minimumFractionDigits: digits,
			maximumFractionDigits: digits
		});
		numberFormatters.set(key, fmt);
	}
	return fmt;
}
function historyNumber(value, locale, compact = false) {
	return getNumberFormat(locale, compact).format(BigInt(value));
}
function historyMoneyParts(value, locale) {
	const raw = BigInt(value);
	const digits = raw < 10000000n ? 4 : 2;
	const unit = 10n ** BigInt(8 - digits);
	const base = 10n ** BigInt(digits);
	const rounded = (raw + unit / 2n) / unit;
	const fraction = String(rounded % base).padStart(digits, "0");
	return getMoneyFormat(locale, digits).formatToParts(rounded / base).map((part) => part.type === "fraction" ? {
		...part,
		value: fraction
	} : part);
}
function historyMoney(value, locale) {
	return historyMoneyParts(value, locale).map((part) => part.value).join("");
}
function percentOf(part, total) {
	const denominator = BigInt(total);
	return denominator === 0n ? 0 : Number(BigInt(part) * 100000n / denominator) / 1e3;
}
function cacheHitRateOf(row) {
	const input = BigInt(row.inputTokens) + BigInt(row.cacheReadTokens) + BigInt(row.cacheWriteTokens);
	return percentOf(row.cacheReadTokens, input);
}
function clampPercent(value) {
	return Math.min(100, Math.max(0, value));
}
function usedPercent(window) {
	if (window.status === "rate-limited" || window.percent >= 100) return 100;
	return clampPercent(window.percent);
}
function poolAveragePercents(eligibleRefs, readUsage) {
	if (eligibleRefs.length < 2) return void 0;
	const usages = [];
	for (const ref of eligibleRefs) {
		const usage = readUsage(ref);
		if (!usage) return void 0;
		usages.push(usage);
	}
	return [
		Math.round(usages.reduce((sum, usage) => sum + usedPercent(usage.rolling), 0) / usages.length),
		Math.round(usages.reduce((sum, usage) => sum + usedPercent(usage.weekly), 0) / usages.length),
		Math.round(usages.reduce((sum, usage) => sum + usedPercent(usage.monthly), 0) / usages.length)
	];
}
function windowTone(window) {
	if (window.status === "rate-limited" || window.percent >= 100) return "limited";
	return window.percent >= 80 ? "high" : "normal";
}
function worstTone(...windows) {
	let worst = 0;
	for (const window of windows) {
		if (window === void 0) continue;
		const tone = windowTone(window);
		const rank = tone === "limited" ? 2 : tone === "high" ? 1 : 0;
		if (rank > worst) worst = rank;
	}
	return worst === 2 ? "limited" : worst === 1 ? "high" : "normal";
}
function resetInterval(resetsAt, now) {
	const remaining = Date.parse(resetsAt) - now;
	if (!Number.isFinite(remaining)) return { unit: "unknown" };
	if (remaining <= 0) return { unit: "due" };
	const minutes = Math.max(1, Math.round(remaining / 6e4));
	if (minutes < 60) return {
		unit: "minutes",
		value: minutes
	};
	const hours = Math.round(minutes / 60);
	if (hours < 24) return {
		unit: "hours",
		value: hours
	};
	return {
		unit: "days",
		value: Math.round(hours / 24)
	};
}
// src/host/dsh-go/shared.ts
function noticeStyle(color) {
	return color === "gray" ? { size: "caption" } : {
		size: "caption",
		color
	};
}
function failedReading(previous, error, details) {
	return details?.retainPrevious && !details.missingCredential && details.source && details.source === previous.value?.source ? {
		value: previous.value,
		at: previous.at,
		error
	} : {
		at: 0,
		error
	};
}
function panelCache(ctx, options) {
	const entries = /* @__PURE__ */ new Map();
	let disposed = false;
	const invalidate = (matches) => {
		for (const [key, entry] of entries) {
			if (matches && !matches(key)) continue;
			entries.delete(key);
			entry.pending?.abort();
		}
	};
	ctx.effect(() => () => {
		disposed = true;
		invalidate();
	});
	const load = async (key, force, read) => {
		const entry = entries.get(key) ?? { at: 0 };
		if (disposed || entry.pending || !force && entry.value !== void 0 && options.now() - entry.at < options.ttl) return;
		const pending = new AbortController();
		entry.pending = pending;
		entries.set(key, entry);
		if (options.notifyLoading) {
			entry.error = void 0;
			options.notify();
			if (pending.signal.aborted) return;
		}
		let next;
		try {
			next = {
				value: await read(pending.signal),
				at: options.now()
			};
		} catch (error) {
			if (pending.signal.aborted) return;
			next = options.failure(error, entry);
		}
		if (pending.signal.aborted) return;
		entry.pending = void 0;
		entry.value = next.value;
		entry.at = next.at;
		entry.error = next.error;
		options.notify();
	};
	return {
		get: (key) => entries.get(key),
		load,
		invalidate
	};
}
function panelScopes(ctx, fresh, emit) {
	const states = /* @__PURE__ */ new Map();
	const listeners = /* @__PURE__ */ new Set();
	ctx.effect(() => () => {
		listeners.clear();
		states.clear();
	});
	const stateFor = (scope) => {
		const key = scopeKey(scope);
		let state = states.get(key);
		if (state === void 0) {
			state = fresh();
			states.set(key, state);
		}
		return state;
	};
	const push = (listener) => {
		try {
			emit(listener);
		} catch {}
	};
	const notify = (only) => {
		const key = only && scopeKey(only);
		for (const listener of listeners) if (!key || scopeKey(listener.scope) === key) push(listener);
	};
	const subscribe = (listener) => {
		const key = scopeKey(listener.scope);
		const hasListeners = () => [...listeners].some((entry) => scopeKey(entry.scope) === key);
		if (!hasListeners()) states.set(key, fresh());
		listeners.add(listener);
		push(listener);
		return () => {
			if (listeners.delete(listener) && !hasListeners()) states.delete(key);
		};
	};
	return {
		listeners,
		stateFor,
		notify,
		subscribe
	};
}
function sessionSubscriptions(ctx, manager, changed) {
	const active = /* @__PURE__ */ new Map();
	ctx.effect(() => () => {
		for (const entry of active.values()) entry.close();
		active.clear();
	});
	return ({ sessionId }) => {
		if (typeof sessionId !== "string" || !sessionId) return () => {};
		let entry = active.get(sessionId);
		if (!entry) {
			entry = {
				count: 0,
				close: manager.watchSession(sessionId, () => changed({ sessionId }))
			};
			active.set(sessionId, entry);
		}
		entry.count++;
		let closed = false;
		return () => {
			if (closed || active.get(sessionId) !== entry) return;
			closed = true;
			if (--entry.count === 0) {
				active.delete(sessionId);
				entry.close();
			}
		};
	};
}
function watchPanelInputs(ctx, current, refresh) {
	const identity = () => {
		const config = current();
		return {
			network: JSON.stringify([config.baseURL, config.proxyURL]),
			accounts: new Map(accountsOf(config).map((account) => [account.apiKeyEnv, account.id]))
		};
	};
	let before = identity();
	const sync = () => {
		const after = identity();
		const changed = /* @__PURE__ */ new Set([...before.accounts.keys(), ...after.accounts.keys()]);
		for (const ref of changed) if (before.accounts.get(ref) === after.accounts.get(ref)) changed.delete(ref);
		const networkChanged = before.network !== after.network;
		before = after;
		refresh(networkChanged, changed);
	};
	ctx.on("loader/volatile-update", sync);
	ctx.on("settings/document-updated", (ns) => {
		if (ns === "opencode-go") sync();
	});
	let provider = ctx.get("credentials");
	ctx.on("internal/service", (name) => {
		if (name !== "credentials" || ctx.get("credentials") === provider) return;
		provider = ctx.get("credentials");
		refresh(false, new Set(before.accounts.keys()));
	});
	ctx.on("credentials/reference-updated", (ref) => {
		if (before.accounts.has(ref)) refresh(false, /* @__PURE__ */ new Set([ref]));
	});
}
const COPY = {
	zh: {
		modeLabel: "账号模式",
		single: "单账号",
		smart: "智能路由",
		singleUse: "所有会话使用",
		singleHint: "所有会话和子智能体只用此账号。套餐用完后，可按 Console 的「使用余额」设置继续扣费。",
		singleMissing: "请求已暂停，请选择账号",
		singleInactive: "未选用",
		accountsTab: "账号池",
		poolToggle: "启用此账号",
		poolDisabled: "已停用",
		routeHint: "优先使用剩余套餐额度。套餐都用完后，可按 Console 的「使用余额」设置继续扣费。",
		loadHint: (count, sessions) => `${count} 个请求进行中 · ${sessions} 个活跃会话`,
		loadCompact: (count, sessions) => `${count} 请求中 · ${sessions} 会话`,
		poolSummary: (ready, total) => `${ready}/${total} 个账号可用`,
		poolSummaryShort: (ready, total) => `${ready}/${total} 可用`,
		poolReadyMetric: "可用账号",
		poolLoadMetric: "池负载",
		poolLoadCaption: "请求中 · 活跃会话",
		poolAverageLabel: (count) => `池平均已用（${count} 账号）`,
		quotaReset5h: "5 小时重置",
		quotaResetWeek: "本周重置",
		quotaResetMonth: "本月重置",
		accountsListTitle: "账号列表",
		accountsListHint: "点按查看与编辑",
		accountCurrentTag: "当前",
		accountSelectedTag: "已选",
		accountCurrentSelectedTag: "当前 · 已选",
		accountReadyTag: "可用",
		autoEnableNewModels: "自动启用新模型",
		modelFilterLabel: "状态筛选",
		modelFilterAll: "全部",
		modelFilterOn: "已开启",
		modelFilterOff: "已关闭",
		fiveHour: "5 小时",
		weekly: "本周",
		monthly: "本月",
		used: "已用",
		addAccount: "添加账号",
		keyPlaceholder: "粘贴 API Key（提交后不在页面回显）",
		cancel: "取消",
		searchModels: "搜索模型",
		searchPlaceholder: "输入模型名称或 ID",
		enableFiltered: "开启筛选",
		disableFiltered: "关闭筛选",
		refreshModels: "刷新目录",
		refreshQuota: "刷新额度",
		fiveHourShort: "5h",
		weekShort: "周",
		monthShort: "月",
		stripLoading: "读取额度…",
		stripNoKey: "未配置 Key",
		stripUnavailable: "额度不可用",
		justNow: "刚刚更新",
		minutesAgo: (n) => `${n} 分钟前更新`,
		resetMinutes: (n) => `${n} 分钟后重置`,
		resetHours: (n) => `${n} 小时后重置`,
		resetDays: (n) => `${n} 天后重置`,
		resetDue: "即将重置",
		resetUnknown: "重置时间未知",
		limited: "已达套餐上限",
		exhausted: "已用完",
		unavailable: "暂时无法读取额度",
		missingCredential: "还没有可用的 API Key，请在下方添加账号",
		loading: "正在读取额度…",
		never: "尚未读取",
		defaultAccount: "默认账号",
		noAccounts: "还没有账号，先添加一个",
		noModels: "目录里还没有可用模型",
		quotaEmptyTitle: "还没有 OpenCode Go 账号",
		quotaEmptyMessage: "切到「账号池」页添加 API Key 后，即可查看 5 小时、本周与本月额度。",
		refreshView: "刷新界面",
		addedRefresh: "账号已添加，点「刷新界面」查看详情",
		addedRefreshMulti: "账号已添加，可在账号列表中选择；点「刷新额度」或重开以显示多账号控件",
		accountsEmptyHint: "添加首个账号后即可查看额度或替换 Key。",
		keyWarning: "API Key 只写入主机凭据服务，不会在页面回显；输入框本身是明文，请确保周围无人。",
		added: "账号已添加",
		addedSelect: "账号已添加，可在账号列表中选择切换",
		addFailed: "添加账号失败，请检查名称与 Key 后重试",
		switched: "已切换账号",
		switchFailed: "切换失败，请重试",
		switchDisabled: "该账号已停用，请先启用后再用于本会话",
		removed: "当前账号已删除",
		removedRefresh: "当前账号已删除，点「刷新界面」查看空状态",
		removeFailed: "删除账号失败，请刷新后重试",
		toggled: "模型开关已更新",
		toggleFailed: "模型更新失败",
		allUpdated: "已更新当前筛选的模型",
		refreshStarted: "正在刷新…",
		quotaTab: "额度",
		modelsTab: "模型",
		settingsTab: "设置",
		settingsGeneralTitle: "常规与协议",
		settingsEnabled: "启用 OpenCode Go",
		settingsTransport: "传输协议",
		settingsTransportWs: "WebSocket（优先）",
		settingsTransportHttp: "HTTP",
		settingsStrip: "输入框上方显示额度条",
		settingsNetworkTitle: "网关与代理",
		settingsBaseUrl: "Go 网关地址",
		settingsProxyUrl: "代理地址（可选）",
		settingsProxyPlaceholder: "留空直连，支持 http:// / https:// / socks5://",
		settingsSaveNetwork: "保存网络设置",
		settingsSaved: "设置已保存",
		settingsSaveFailed: "设置保存失败，请稍后重试",
		settingsInvalidUrl: "网关或代理地址格式无效",
		settingsProxyRedacted: "当前代理含认证凭据（页面已脱敏，不回显用户名密码）；保持地址不变将保留原凭据，清空可取消代理。",
		settingsHint: "超时与刷新间隔等高级项可在 DSH Go 插件管理中调整。",
		settingsOpenPlugins: "打开插件管理",
		prevPage: "上一页",
		nextPage: "下一页",
		pageLabel: (page, total) => `第 ${page}/${total} 页`,
		modelCount: (total) => `共 ${total} 个模型，每页 8 个`,
		scopeSession: "本会话账号",
		previewLabel: "预览账号",
		alreadyCurrent: "已经是当前账号",
		accountConfigured: "Key 已配置",
		accountMissing: "未配置 Key",
		accountUnknown: "状态未知",
		accountHint: "重命名、替换 Key 和删除在下方展开。",
		accountPoolIncluded: "已启用",
		accountPoolDuplicate: "同一 Key",
		accountPoolLimited: "已限流",
		accountPoolQuota: "额度耗尽",
		accountPoolCredential: "凭据异常",
		accountDetails: "账号详情",
		accountSetSession: "本会话使用",
		accountRename: "重命名",
		accountReplaceKey: "替换 Key",
		accountRemoveConfirm: "确认删除",
		accountRemoveTitle: "删除账号",
		externalRemoveHint: (name) => `移除「${name}」后，主机会保留它引用的外部凭据。`,
		accountRemoveHint: (name) => `删除「${name}」会同时删除它在主机凭据服务中的 Key，且不可撤销。`,
		accountRenamed: "名称已更新",
		accountRenameFailed: "重命名失败",
		accountKeyReplaced: "Key 已更新",
		accountKeyReplaceFailed: "替换 Key 失败",
		accountFormName: "账号名称",
		accountFormKey: "API Key",
		accountFormSubmit: "添加账号",
		poolChangeFailed: "账号池更新失败",
		fallbackNotice: (from, to) => `已从「${from}」自动回退到「${to}」`,
		modelDeprecated: "已弃用",
		usageRange: "时间范围",
		usageRangeToday: "今日",
		usageRange7d: "7 天",
		usageRange30d: "30 天",
		usageRange90d: "90 天",
		usageRequests: "请求",
		usageTokens: "Tokens",
		usageCacheHit: "缓存命中",
		usageSpend: "花费",
		usageDailyChart: "每日 Tokens",
		usageBucketChart: (days) => `每 ${days} 日 Tokens`,
		usagePeak: (value) => `峰值 ${value}`,
		usageBucketPeak: (days, value) => `${days} 日峰值 ${value}`,
		usageDailyAvg: (value) => `日均 ${value}`,
		usageInputOutput: "输入 / 输出",
		usageCacheReadWrite: "缓存读 / 缓存写",
		usageCopy: "复制摘要",
		usageCopied: "已复制用量摘要",
		usageCopyEmpty: "暂无可复制的用量",
		usageByModel: "模型排行",
		usageLoading: "正在读取用量历史…",
		usageEmpty: "所选范围内没有用量记录",
		usageRefresh: "刷新",
		usageUpdated: (time) => `更新于 ${time}`,
		usageGenerated: "按 UTC 统计",
		usageModel: "模型",
		usageAccount: "统计账号",
		usageErrorMissing: "当前账号没有可用的 API Key",
		usageErrorCredential: "无法读取账号凭据，请在网页版重新填写 Key",
		usageErrorProxy: "代理配置不可用，请检查高级设置",
		usageErrorPermission: "当前凭据没有查看用量历史的权限",
		usageErrorUpstream: "官方控制台暂时不可用，请稍后重试",
		usageErrorUnsupported: "用量历史仅支持 OpenCode 官方网关，当前账号使用了其他网关",
		usageErrorNetwork: "网络不可用，请检查连接后重试",
		usageErrorTimeout: "读取超时，请稍后重试",
		usageErrorInvalid: "官方返回的数据无法解析",
		usageErrorUnknown: "读取失败，请稍后重试",
		usageNoAccountsTitle: "还没有 OpenCode Go 账号",
		usageNoAccountsMessage: "先到「账号池」页添加 API Key，再回来查看用量。",
		usageGoAccounts: "去添加账号"
	},
	en: {
		modeLabel: "Account mode",
		single: "Single account",
		smart: "Smart routing",
		singleUse: "Use for all sessions",
		singleHint: "All sessions and agents use this account. Enable “Use balance” in Console to pay for usage beyond the plan limit.",
		singleMissing: "Requests paused. Choose an account.",
		singleInactive: "Not selected",
		accountsTab: "Account pool",
		poolToggle: "Enable this account",
		poolDisabled: "Disabled",
		routeHint: "Accounts with plan allowance left go first. When all reach their limits, Console’s “Use balance” setting applies.",
		loadHint: (count, sessions) => `${count} in flight · ${sessions} active sessions`,
		loadCompact: (count, sessions) => `${count} active · ${sessions} sess`,
		poolSummary: (ready, total) => `${ready}/${total} accounts available`,
		poolSummaryShort: (ready, total) => `${ready}/${total} ready`,
		poolReadyMetric: "Available",
		poolLoadMetric: "Pool load",
		poolLoadCaption: "In flight · sessions",
		poolAverageLabel: (count) => `Pool avg (${count} accts)`,
		quotaReset5h: "5h reset",
		quotaResetWeek: "Weekly reset",
		quotaResetMonth: "Monthly reset",
		accountsListTitle: "Accounts",
		accountsListHint: "Tap to inspect & edit",
		accountCurrentTag: "Current",
		accountSelectedTag: "Selected",
		accountCurrentSelectedTag: "Current · Selected",
		accountReadyTag: "Ready",
		autoEnableNewModels: "Automatically enable new models",
		modelFilterLabel: "Filter",
		modelFilterAll: "All",
		modelFilterOn: "Enabled",
		modelFilterOff: "Disabled",
		fiveHour: "5 hours",
		weekly: "Weekly",
		monthly: "Monthly",
		used: "used",
		addAccount: "Add account",
		keyPlaceholder: "Paste an API key (never echoed back)",
		cancel: "Cancel",
		searchModels: "Search models",
		searchPlaceholder: "Name or model ID",
		enableFiltered: "Enable filtered",
		disableFiltered: "Disable filtered",
		refreshModels: "Refresh catalog",
		refreshQuota: "Refresh quota",
		fiveHourShort: "5h",
		weekShort: "W",
		monthShort: "M",
		stripLoading: "Reading quota…",
		stripNoKey: "No API key",
		stripUnavailable: "Quota unavailable",
		justNow: "updated just now",
		minutesAgo: (n) => `updated ${n} min ago`,
		resetMinutes: (n) => `resets in ${n} min`,
		resetHours: (n) => `resets in ${n} h`,
		resetDays: (n) => `resets in ${n} d`,
		resetDue: "resets soon",
		resetUnknown: "reset time unknown",
		limited: "plan limit reached",
		exhausted: "exhausted",
		unavailable: "Quota is unavailable right now",
		missingCredential: "No API key yet; add an account below",
		loading: "Reading quota…",
		never: "Not read yet",
		defaultAccount: "Default account",
		noAccounts: "No account yet; add one below",
		noModels: "No usable models in the catalog",
		quotaEmptyTitle: "No OpenCode Go account yet",
		quotaEmptyMessage: "Add an API key on the Account pool tab to see the 5-hour, weekly and monthly quota.",
		refreshView: "Refresh view",
		addedRefresh: "Account added; tap “Refresh view” for details",
		addedRefreshMulti: "Account added; pick it in the account list, or refresh quota for multi-account controls",
		accountsEmptyHint: "Add an account to view quota or replace keys.",
		keyWarning: "The API key is written to the host credential service and is never echoed; the input itself is plain text.",
		added: "Account added",
		addedSelect: "Account added; choose it in the account list to switch",
		addFailed: "Could not add the account; check the name and key",
		switched: "Account switched",
		switchFailed: "Switch failed; try again",
		switchDisabled: "Account is disabled; enable it first",
		removed: "Current account removed",
		removedRefresh: "Current account removed; tap “Refresh view” to update",
		removeFailed: "Could not remove the account. Refresh and try again.",
		toggled: "Model updated",
		toggleFailed: "Could not update the model",
		allUpdated: "Updated the currently filtered models",
		refreshStarted: "Refreshing…",
		quotaTab: "Quota",
		modelsTab: "Models",
		settingsTab: "Settings",
		settingsGeneralTitle: "General & transport",
		settingsEnabled: "Enable OpenCode Go",
		settingsTransport: "Transport",
		settingsTransportWs: "WebSocket (preferred)",
		settingsTransportHttp: "HTTP",
		settingsStrip: "Show composer quota strip",
		settingsNetworkTitle: "Gateway & proxy",
		settingsBaseUrl: "Gateway URL",
		settingsProxyUrl: "Proxy URL (optional)",
		settingsProxyPlaceholder: "Leave blank for direct; http://, https:// or socks5://",
		settingsSaveNetwork: "Save network",
		settingsSaved: "Settings saved",
		settingsSaveFailed: "Could not save settings; try again",
		settingsInvalidUrl: "Invalid gateway or proxy URL",
		settingsProxyRedacted: "Current proxy includes credentials (redacted here); keeping this host preserves them, clearing removes the proxy.",
		settingsHint: "Adjust timeouts and refresh interval in DSH Go Plugin settings.",
		settingsOpenPlugins: "Open plugin settings",
		prevPage: "Previous",
		nextPage: "Next",
		pageLabel: (page, total) => `Page ${page}/${total}`,
		modelCount: (total) => `${total} models, 8 per page`,
		scopeSession: "Session account",
		previewLabel: "Preview account",
		alreadyCurrent: "Already the current account",
		accountConfigured: "Key configured",
		accountMissing: "No key",
		accountUnknown: "State unknown",
		accountHint: "Rename, replace key and remove are below.",
		accountPoolIncluded: "Enabled",
		accountPoolDuplicate: "Same key",
		accountPoolLimited: "Rate limited",
		accountPoolQuota: "Quota exhausted",
		accountPoolCredential: "Credential rejected",
		accountDetails: "Account details",
		accountSetSession: "Use in this session",
		accountRename: "Rename",
		accountReplaceKey: "Replace key",
		accountRemoveConfirm: "Remove",
		accountRemoveTitle: "Remove account",
		externalRemoveHint: (name) => `Removing “${name}” keeps the external credential on the host.`,
		accountRemoveHint: (name) => `Removing “${name}” also deletes its key from the host. This cannot be undone.`,
		accountRenamed: "Name updated",
		accountRenameFailed: "Could not rename the account",
		accountKeyReplaced: "Key updated",
		accountKeyReplaceFailed: "Could not replace the key",
		accountFormName: "Account name",
		accountFormKey: "API Key",
		accountFormSubmit: "Add account",
		poolChangeFailed: "Could not update the pool",
		fallbackNotice: (from, to) => `Automatically fell back from “${from}” to “${to}”`,
		modelDeprecated: "deprecated",
		usageRange: "Range",
		usageRangeToday: "Today",
		usageRange7d: "7 days",
		usageRange30d: "30 days",
		usageRange90d: "90 days",
		usageRequests: "Requests",
		usageTokens: "Tokens",
		usageCacheHit: "Cache hit",
		usageSpend: "Spend",
		usageDailyChart: "Daily tokens",
		usageBucketChart: (days) => `${days}-day tokens`,
		usagePeak: (value) => `Peak ${value}`,
		usageBucketPeak: (days, value) => `${days}-day peak ${value}`,
		usageDailyAvg: (value) => `Avg ${value}/d`,
		usageInputOutput: "Input / Output",
		usageCacheReadWrite: "Cache read / write",
		usageCopy: "Copy summary",
		usageCopied: "Usage summary copied",
		usageCopyEmpty: "No usage to copy yet",
		usageByModel: "Model ranking",
		usageLoading: "Reading usage history…",
		usageEmpty: "No usage in the selected range",
		usageRefresh: "Refresh",
		usageUpdated: (time) => `Updated ${time}`,
		usageGenerated: "Figures are UTC",
		usageModel: "Model",
		usageAccount: "Account",
		usageErrorMissing: "The current account has no usable API key",
		usageErrorCredential: "Could not read the account credential; re-enter the key in the Web page",
		usageErrorProxy: "The proxy is unavailable; check Advanced settings",
		usageErrorPermission: "This credential cannot read usage history",
		usageErrorUpstream: "The official console is unavailable; try again later",
		usageErrorUnsupported: "Usage history requires the official OpenCode gateway; this account uses another gateway",
		usageErrorNetwork: "Network unavailable; check the connection and retry",
		usageErrorTimeout: "The request timed out; try again later",
		usageErrorInvalid: "The official response could not be parsed",
		usageErrorUnknown: "Could not read usage history; try again later",
		usageNoAccountsTitle: "No OpenCode Go account yet",
		usageNoAccountsMessage: "Add an API key on the Account pool tab, then come back for usage.",
		usageGoAccounts: "Add account"
	}
};
const language = (locale) => /^zh(?:[-_]|$)/i.test(locale ?? "") ? "zh" : "en";
function panelActions(handlers) {
	return Object.fromEntries(Object.entries(handlers).map(([name, handle]) => [name, (scope, event) => handle(isScope(scope) ? scope : {}, event)]));
}
const isScope = (value) => !!value && typeof value === "object";
function scopeKey(scope) {
	return typeof scope.sessionId === "string" && scope.sessionId.length > 0 ? "s:" + scope.sessionId : "global";
}
function resetText(resetsAt, locale, now) {
	const t = COPY[locale];
	const { unit, value } = resetInterval(resetsAt, now);
	switch (unit) {
		case "unknown": return t.resetUnknown;
		case "due": return t.resetDue;
		case "minutes": return t.resetMinutes(value);
		case "hours": return t.resetHours(value);
		case "days": return t.resetDays(value);
	}
}
function updatedText(at, locale, now) {
	const t = COPY[locale];
	if (!at) return t.never;
	const minutes = Math.floor(Math.max(0, now - at) / 6e4);
	return minutes < 1 ? t.justNow : t.minutesAgo(minutes);
}
function cleanAccountName(value) {
	return value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
}
function truncateText(value, max) {
	const points = [...value];
	if (points.length <= max) return value;
	if (max <= 1) return "…";
	return points.slice(0, max - 1).join("") + "…";
}
function stripPayload(cfg, ref, cached, locale) {
	const t = COPY[locale];
	if (!cfg.showComposerQuota) return { text: null };
	const accounts = visibleAccounts(cfg);
	if (!ref && accounts.length) return {
		text: t.singleMissing,
		tone: "warn"
	};
	if (accounts.length === 0) return {
		text: t.stripNoKey,
		tone: "warn"
	};
	if (accounts.every((row) => row.enabled === false)) return {
		text: t.poolDisabled,
		tone: "warn"
	};
	const account = accounts.find((entry) => entry.apiKeyEnv === ref)?.name?.trim() || t.defaultAccount;
	if (cached?.value) {
		const tone = cached.error ? "warn" : quotaTone(cached.value);
		return {
			text: stripText(cached.value, locale, account),
			...tone ? { tone } : {}
		};
	}
	if (cached?.error === "missing") return {
		text: stripStatus(account, t.stripNoKey),
		tone: "warn"
	};
	if (cached?.error === "unavailable") return {
		text: stripStatus(account, t.stripUnavailable),
		tone: "warn"
	};
	return { text: stripStatus(account, t.stripLoading) };
}
const STRIP_TEXT_MAX = 24;
function stripText(usage, locale, accountName) {
	const t = COPY[locale];
	const percent = (value) => Math.round(clampPercent(value));
	const account = cleanAccountName(accountName) || t.defaultAccount;
	const rolling = percent(usage.rolling.percent);
	const weekly = percent(usage.weekly.percent);
	const monthly = percent(usage.monthly.percent);
	const suffixes = [
		t.fiveHourShort + " " + rolling + "% · " + t.weekShort + " " + weekly + "% · " + t.monthShort + " " + monthly + "%",
		t.fiveHourShort + " " + rolling + "%·" + t.weekShort + " " + weekly + "%·" + t.monthShort + " " + monthly + "%",
		t.fiveHourShort + rolling + "%·" + t.weekShort + weekly + "%·" + t.monthShort + monthly + "%"
	];
	for (const suffix of suffixes) if ([...account].length + 1 + [...suffix].length <= STRIP_TEXT_MAX) return account + " " + suffix;
	const suffix = suffixes[suffixes.length - 1];
	return truncateText(account, Math.max(1, STRIP_TEXT_MAX - [...suffix].length - 1)) + " " + suffix;
}
function stripStatus(accountName, text) {
	const account = cleanAccountName(accountName);
	const budget = STRIP_TEXT_MAX - [...text].length - 1;
	return account && budget >= 1 ? truncateText(account, budget) + " " + text : text;
}
function formatContextWindow(tokens) {
	if (typeof tokens !== "number" || !Number.isFinite(tokens) || tokens <= 0) return "";
	if (tokens >= 1e6) {
		const millions = tokens / 1e6;
		return `${Number.isInteger(millions) ? millions : millions.toFixed(1)}M`;
	}
	if (tokens >= 1e3) return `${Math.round(tokens / 1e3)}K`;
	return `${tokens}`;
}
function quotaProgress(usage, locale, now, error) {
	const t = COPY[locale];
	return USAGE_WINDOWS.map((key) => {
		const window = usage?.[key];
		const percent = window ? Math.round(clampPercent(window.percent)) : 0;
		const limited = window?.status === "rate-limited";
		const exhausted = window ? window.percent >= 100 : false;
		const status = limited ? t.limited : exhausted ? t.exhausted : "";
		const reset = window ? resetText(window.resetsAt, locale, now) : "";
		const caption = !window ? error ?? t.loading : `${percent}% ${t.used}${status ? ` · ${status}` : ""}${reset ? ` · ${reset}` : ""}`;
		const ringCaption = window ? `${percent}%` : "—";
		const resetLabel = !window ? "—" : [status, reset].filter(Boolean).join(" · ") || "—";
		const tone = window && progressTone(windowTone(window));
		return {
			percent,
			caption,
			ringCaption,
			resetText: resetLabel,
			...tone ? { tone } : {}
		};
	});
}
function progressTone(tone) {
	return tone === "limited" ? "bad" : tone === "high" ? "warn" : void 0;
}
function quotaTone(usage) {
	return progressTone(worstTone(usage.rolling, usage.weekly, usage.monthly));
}
function formatNumber(value, locale, compact = false) {
	return historyNumber(value, locale === "zh" ? "zh-CN" : "en-US", compact);
}
function formatMoney(microCents, locale) {
	return historyMoney(microCents, locale === "zh" ? "zh-CN" : "en-US");
}
function clockLabel(at, locale) {
	if (!at) return "—";
	return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
		hour: "2-digit",
		minute: "2-digit",
		hour12: false,
		timeZone: "UTC"
	}).format(new Date(at));
}
function eventString(event, key) {
	const value = event.value?.[key];
	return typeof value === "string" ? value : "";
}
function eventBoolean(event) {
	const value = event.value;
	if (!value || typeof value !== "object") return void 0;
	const record = value;
	return typeof record.value === "boolean" ? record.value : void 0;
}
function eventStrings(event) {
	const payload = event.value;
	if (!payload || typeof payload !== "object" || Array.isArray(payload)) return;
	const record = payload;
	const raw = Object.hasOwn(record, "values") ? record.values : record.value;
	if (!Array.isArray(raw) || new Set(raw).size !== raw.length || !Array.from(raw).every((id) => typeof id === "string" && id.length > 0)) return;
	return raw;
}
function formValue(event, path) {
	const values = event.value?.values;
	if (!values || typeof values !== "object") return void 0;
	return values[`data.form.${path}`];
}
// src/host/dsh-go/console-views.ts
function accountData(accounts, active, focusedId, pool, t, single = false) {
	const health = new Map(pool.accounts.map((row) => [row.ref, row]));
	const rows = accounts.map((account) => ({
		id: account.id,
		label: cleanAccountName(account.name) || t.defaultAccount,
		active: account.apiKeyEnv === active,
		enabled: account.enabled !== false,
		state: health.get(account.apiKeyEnv)?.state ?? "unknown"
	}));
	const activeRow = rows.find((row) => row.active);
	const focused = rows.find((row) => row.id === focusedId) ?? activeRow ?? rows[0];
	const accountRefs = new Set(accounts.map((account) => account.apiKeyEnv));
	const eligibleRefs = [...new Set(pool.eligibleRefs.filter((ref) => accountRefs.has(ref)))];
	const coolingSet = new Set(pool.coolingRefs ?? []);
	const readyCount = eligibleRefs.filter((ref) => !coolingSet.has(ref)).length;
	const poolSummaryTag = t.poolSummaryShort(readyCount, rows.length);
	const poolSummaryTone = rows.length === 0 ? "muted" : readyCount === 0 ? "bad" : readyCount < rows.length ? "warn" : "good";
	const poolReadyValue = `${readyCount} / ${rows.length}`;
	const poolLoadValue = `${(pool.loads ?? []).reduce((sum, entry) => sum + (entry?.inFlight ?? 0), 0)} · ${(pool.loads ?? []).reduce((sum, entry) => sum + (entry?.sessions ?? 0), 0)}`;
	if (!focused) return {
		rows,
		activeRow,
		focused,
		details: {
			state: "unknown",
			stateLabel: "—",
			stateTone: "muted",
			poolLabel: "—",
			poolTone: "muted",
			note: t.accountsEmptyHint,
			removeHint: t.noAccounts
		},
		accountList: [],
		eligibleRefs,
		readyCount,
		poolSummaryTag,
		poolSummaryTone,
		poolReadyValue,
		poolLoadValue
	};
	const statusFor = (index) => {
		const row = rows[index];
		const account = accounts[index];
		const duplicate = health.get(account.apiKeyEnv)?.duplicateOf !== void 0;
		const load = pool.loads?.[index];
		const cooldown = load?.cooldown;
		const cooldownLabel = cooldown ? cooldown.reason === "quota" ? t.accountPoolQuota : cooldown.reason === "credential" ? t.accountPoolCredential : t.accountPoolLimited : void 0;
		return {
			row,
			account,
			duplicate,
			load,
			cooldown,
			cooldownLabel,
			stateLabel: row.state === "configured" ? t.accountConfigured : row.state === "unavailable" ? t.accountMissing : t.accountUnknown,
			stateTone: row.state === "configured" ? "good" : row.state === "unavailable" ? "bad" : "muted",
			poolLabel: single ? cooldownLabel ?? (row.active ? t.accountCurrentTag : t.singleInactive) : !row.enabled ? t.poolDisabled : cooldownLabel ?? (duplicate ? t.accountPoolDuplicate : t.accountPoolIncluded),
			poolTone: !row.enabled || single && !row.active ? "muted" : cooldown?.reason === "credential" ? "bad" : duplicate || cooldown ? "warn" : "good"
		};
	};
	const accountList = rows.map((row, index) => {
		const info = statusFor(index);
		const selected = row.id === focused.id;
		const subtitle = info.load ? `${info.poolLabel} · ${t.loadCompact(info.load.inFlight, info.load.sessions)}` : `${info.stateLabel} · ${info.poolLabel}`;
		const trailing = (!row.enabled ? t.poolDisabled : info.cooldownLabel ?? (row.state === "unavailable" ? t.accountMissing : row.state === "unknown" ? t.accountUnknown : info.duplicate ? t.accountPoolDuplicate : void 0)) ?? (row.active && selected ? t.accountCurrentSelectedTag : row.active ? t.accountCurrentTag : selected ? t.accountSelectedTag : t.accountReadyTag);
		const tone = !row.enabled ? "muted" : row.state === "unavailable" || info.cooldown?.reason === "credential" ? "bad" : info.cooldown || info.duplicate ? "warn" : row.state === "unknown" ? "muted" : row.active ? "good" : selected ? "info" : void 0;
		return {
			title: row.label,
			subtitle,
			trailing,
			icon: "account",
			...tone ? { tone } : {},
			action: {
				id: "focus-account",
				args: { id: row.id }
			}
		};
	});
	const focusedInfo = statusFor(rows.indexOf(focused));
	return {
		rows,
		activeRow,
		focused,
		details: {
			state: focused.state,
			stateLabel: focusedInfo.stateLabel,
			stateTone: focusedInfo.stateTone,
			poolLabel: focusedInfo.poolLabel,
			poolTone: focusedInfo.poolTone,
			note: focusedInfo.load ? t.loadHint(focusedInfo.load.inFlight, focusedInfo.load.sessions) : t.accountHint,
			removeHint: ownsAccountCredential(focusedInfo.account) ? t.accountRemoveHint(focused.label) : t.externalRemoveHint(focused.label)
		},
		accountList,
		eligibleRefs,
		readyCount,
		poolSummaryTag,
		poolSummaryTone,
		poolReadyValue,
		poolLoadValue
	};
}
const MODEL_PAGE_SIZE = 8;
function modelName(model) {
	return model.name?.trim() || model.id;
}
function filteredModels(catalog, query, filter, cfg) {
	const all = (catalog?.models ?? []).filter((model) => !model.configurationMissing);
	const byStatus = filter === "all" ? all : all.filter((model) => isModelEnabled(model, cfg) === (filter === "on"));
	const needle = query.trim().toLowerCase();
	return needle ? byStatus.filter((model) => model.id.toLowerCase().includes(needle) || modelName(model).toLowerCase().includes(needle)) : byStatus;
}
const modelPage = (state, catalog, cfg, offset = 0) => {
	const filtered = filteredModels(catalog?.value, state.modelQuery, state.modelFilter, cfg);
	const pageCount = Math.max(1, Math.ceil(filtered.length / MODEL_PAGE_SIZE));
	const page = Math.min(Math.max(0, state.modelPage + offset), pageCount - 1);
	return {
		filtered,
		pageCount,
		page,
		pageModels: filtered.slice(page * MODEL_PAGE_SIZE, (page + 1) * MODEL_PAGE_SIZE)
	};
};
const modelData = (state, locale, cfg, catalog, nowMs) => {
	const t = COPY[locale];
	const { filtered, page, pageCount, pageModels } = modelPage(state, catalog, cfg);
	state.modelPage = page;
	const modelOptions = pageModels.map((model) => {
		const enabled = isModelEnabled(model, cfg);
		const badge = resolveModelCatalogBadge({
			model,
			nowMs
		});
		const multiplier = typeof badge?.text === "string" ? badge.text : badge?.text[locale];
		return {
			label: (enabled ? "✓ " : "○ ") + modelName(model),
			value: (enabled ? "off:" : "on:") + model.id,
			description: [
				model.id,
				formatContextWindow(model.contextWindow),
				"Go",
				model.deprecated ? t.modelDeprecated : "",
				multiplier
			].filter(Boolean).join(" · ")
		};
	});
	const modelFilterOptions = [
		{
			label: t.modelFilterAll,
			value: "all"
		},
		{
			label: t.modelFilterOn,
			value: "on"
		},
		{
			label: t.modelFilterOff,
			value: "off"
		}
	];
	const modelsNote = !catalog?.value ? catalog?.error ? t.unavailable : t.loading : filtered.length === 0 ? t.noModels : t.modelCount(filtered.length);
	return {
		autoEnableNewModels: cfg.autoEnableNewModels !== false,
		modelFilter: state.modelFilter,
		modelFilterOptions,
		modelOptions,
		modelPageLabel: filtered.length === 0 ? "—" : t.pageLabel(page + 1, pageCount),
		modelQuery: state.modelQuery,
		modelsNote
	};
};
const tabBody = (children) => ({
	type: "stack",
	style: { gap: "S" },
	children
});
const card = (children, kind = "surface") => ({
	type: "stack",
	style: {
		card: kind,
		padding: "M",
		gap: "S"
	},
	children
});
const noticeLine = (field, styleField) => ({
	type: "text",
	text: { $: field },
	tone: "muted",
	style: { $: styleField }
});
const scopeLine = () => ({
	type: "text",
	text: { $: "data.scopeLine" },
	spans: [
		{
			text: { $: "data.scopeLabel" },
			color: "accent",
			weight: "medium"
		},
		{ text: " · " },
		{ text: { $: "data.scopeHint" } }
	],
	tone: "muted",
	style: { size: "caption" }
});
const quotaTab = (t, session, count, enabledCount) => {
	if (count === 0) return {
		label: t.quotaTab,
		children: [tabBody([{
			type: "emptyState",
			icon: "wallet",
			title: t.quotaEmptyTitle,
			message: t.quotaEmptyMessage,
			action: {
				label: t.refreshView,
				action: "refresh-view",
				icon: "refresh"
			}
		}])]
	};
	return {
		label: t.quotaTab,
		children: [tabBody([
			card([
				{
					type: "row",
					style: {
						gap: "S",
						align: "center"
					},
					children: [{
						type: "text",
						text: { $: "data.accountLabel" },
						style: {
							size: "subtitle",
							weight: "semibold"
						}
					}, {
						type: "tag",
						text: { $: "data.poolSummaryTag" },
						tone: { $: "data.poolSummaryTone" }
					}]
				},
				scopeLine(),
				...enabledCount > 1 ? [{
					type: "select",
					label: t.previewLabel,
					bind: "data.previewAccountId",
					options: { $: "data.previewOptions" },
					onChange: "preview-account"
				}] : []
			], "tinted"),
			card([
				noticeLine("data.quotaNotice", "data.quotaNoticeStyle"),
				{
					type: "row",
					style: {
						columns: [
							1,
							1,
							1
						],
						gap: "S"
					},
					children: [
						{
							type: "progress",
							shape: "ring",
							label: t.fiveHour,
							value: { $: "data.quota.0.percent" },
							caption: { $: "data.quota.0.ringCaption" },
							tone: { $: "data.quota.0.tone" }
						},
						{
							type: "progress",
							shape: "ring",
							label: t.weekly,
							value: { $: "data.quota.1.percent" },
							caption: { $: "data.quota.1.ringCaption" },
							tone: { $: "data.quota.1.tone" }
						},
						{
							type: "progress",
							shape: "ring",
							label: t.monthly,
							value: { $: "data.quota.2.percent" },
							caption: { $: "data.quota.2.ringCaption" },
							tone: { $: "data.quota.2.tone" }
						}
					]
				},
				{ type: "divider" },
				{
					type: "keyValue",
					items: { $: "data.quotaResets" }
				}
			]),
			{
				type: "actions",
				items: [{
					label: t.refreshQuota,
					action: "refresh-quota",
					icon: "refresh"
				}, ...enabledCount > 1 && session ? [{
					label: t.accountSetSession,
					action: "switch-preview",
					icon: "account"
				}] : []]
			}
		])]
	};
};
const accountGroups = (t) => [
	{
		label: t.accountRename,
		children: [{
			type: "form",
			label: t.accountRename,
			submit: "rename-account",
			submitLabel: t.accountRename,
			children: [{
				type: "textField",
				label: t.accountFormName,
				bind: "data.form.rename",
				required: true,
				maxLength: 80
			}]
		}]
	},
	{
		label: t.accountReplaceKey,
		children: [{
			type: "form",
			label: t.accountReplaceKey,
			submit: "replace-key",
			submitLabel: t.accountReplaceKey,
			children: [{
				type: "textField",
				label: t.accountFormKey,
				bind: "data.form.key",
				required: true,
				maxLength: 400,
				placeholder: t.keyPlaceholder
			}]
		}, {
			type: "callout",
			text: t.keyWarning,
			tone: "info"
		}]
	},
	{
		label: t.accountRemoveTitle,
		children: [{
			type: "text",
			text: { $: "data.focusedAccount.removeHint" },
			tone: "muted",
			style: { size: "caption" }
		}, {
			type: "confirm",
			id: "remove-account",
			confirmLabel: t.accountRemoveConfirm,
			cancelLabel: t.cancel
		}]
	}
];
const accountDetail = (t, session, single) => {
	return [
		{
			type: "row",
			style: {
				gap: "S",
				align: "center"
			},
			children: [
				{
					type: "text",
					text: { $: "data.focusedAccountTitle" },
					style: {
						size: "subtitle",
						weight: "semibold"
					}
				},
				{
					type: "tag",
					text: { $: "data.focusedAccount.stateLabel" },
					tone: { $: "data.focusedAccount.stateTone" }
				},
				{
					type: "tag",
					text: { $: "data.focusedAccount.poolLabel" },
					tone: { $: "data.focusedAccount.poolTone" }
				}
			]
		},
		single ? {
			type: "actions",
			items: [{
				label: t.singleUse,
				action: "select-single-account",
				icon: "account"
			}]
		} : {
			type: "toggle",
			label: t.poolToggle,
			bind: "data.focusedEnabled",
			onChange: "set-account-enabled"
		},
		{
			type: "text",
			text: { $: "data.focusedAccount.note" },
			tone: "muted",
			style: { size: "caption" }
		},
		...session && !single ? [{
			type: "actions",
			items: [{
				label: t.accountSetSession,
				action: "set-session-account",
				icon: "account"
			}]
		}] : [],
		{
			type: "accordion",
			items: accountGroups(t)
		}
	];
};
const addAccountForm = (t, expanded) => ({
	type: "collapsible",
	label: t.addAccount,
	...expanded ? { expanded: true } : {},
	children: [{
		type: "form",
		label: t.addAccount,
		submit: "add-account",
		submitLabel: t.accountFormSubmit,
		children: [{
			type: "textField",
			label: t.accountFormName,
			bind: "data.form.add.name",
			required: true,
			maxLength: 80
		}, {
			type: "textField",
			label: t.accountFormKey,
			bind: "data.form.add.key",
			required: true,
			maxLength: 400,
			placeholder: t.keyPlaceholder
		}]
	}, {
		type: "callout",
		text: t.keyWarning,
		tone: "info"
	}]
});
const accountsTab = (t, session, count, single) => {
	const mode = {
		type: "segmented",
		label: t.modeLabel,
		bind: "data.accountMode",
		options: { $: "data.accountModes" },
		onChange: "set-account-mode"
	};
	const summary = {
		type: "text",
		text: { $: "data.accountsSummary" },
		style: {
			size: "body",
			weight: "semibold"
		}
	};
	const scope = scopeLine();
	const notice = noticeLine("data.accountsNotice", "data.accountsNoticeStyle");
	if (count === 0) return {
		label: t.accountsTab,
		children: [tabBody([
			mode,
			summary,
			scope,
			notice,
			addAccountForm(t, true),
			{
				type: "actions",
				items: [{
					label: t.refreshView,
					action: "refresh-view",
					icon: "refresh"
				}]
			}
		])]
	};
	return {
		label: t.accountsTab,
		children: [tabBody([
			mode,
			single ? {
				type: "text",
				text: { $: "data.accountLabel" },
				style: {
					size: "subtitle",
					weight: "semibold"
				}
			} : {
				type: "grid",
				columns: 2,
				children: [{
					type: "metric",
					label: t.poolReadyMetric,
					value: { $: "data.poolReadyValue" },
					caption: { $: "data.accountsSummary" }
				}, {
					type: "metric",
					label: t.poolLoadMetric,
					value: { $: "data.poolLoadValue" },
					caption: { $: "data.poolLoadCaption" }
				}]
			},
			card([
				{
					type: "row",
					style: {
						gap: "S",
						align: "center"
					},
					children: [{
						type: "text",
						text: t.accountsListTitle,
						style: {
							size: "subtitle",
							weight: "semibold"
						}
					}, {
						type: "text",
						text: t.accountsListHint,
						tone: "muted",
						style: { size: "caption" }
					}]
				},
				scope,
				notice,
				{
					type: "list",
					items: { $: "data.accountList" }
				}
			]),
			card(accountDetail(t, session, single)),
			addAccountForm(t, false),
			{
				type: "actions",
				items: [{
					label: t.refreshView,
					action: "refresh-view",
					icon: "refresh"
				}]
			}
		])]
	};
};
const modelsTab = (t) => ({
	label: t.modelsTab,
	children: [tabBody([card([
		{
			type: "toggle",
			label: t.autoEnableNewModels,
			bind: "data.autoEnableNewModels",
			onChange: "models-auto-enable"
		},
		{
			type: "textField",
			label: t.searchModels,
			bind: "data.modelQuery",
			onChange: "model-search",
			placeholder: t.searchPlaceholder
		},
		{
			type: "segmented",
			label: t.modelFilterLabel,
			bind: "data.modelFilter",
			options: { $: "data.modelFilterOptions" },
			onChange: "model-filter"
		},
		{
			type: "options",
			id: "models-toggle",
			multi: false,
			options: { $: "data.modelOptions" },
			selected: []
		},
		{
			type: "row",
			style: {
				gap: "S",
				align: "center"
			},
			children: [{
				type: "text",
				text: { $: "data.modelPageLabel" },
				tone: "muted",
				style: { size: "caption" }
			}, {
				type: "text",
				text: { $: "data.modelsNote" },
				tone: "muted",
				style: { size: "caption" }
			}]
		},
		{
			type: "actions",
			items: [{
				label: t.prevPage,
				action: "models-prev"
			}, {
				label: t.nextPage,
				action: "models-next"
			}]
		}
	]), {
		type: "actions",
		items: [
			{
				label: t.enableFiltered,
				action: "models-all-on"
			},
			{
				label: t.disableFiltered,
				action: "models-all-off"
			},
			{
				label: t.refreshModels,
				action: "refresh-models",
				icon: "refresh"
			}
		]
	}])]
});
const settingsTab = (t) => ({
	label: t.settingsTab,
	children: [tabBody([
		card([
			{
				type: "text",
				text: t.settingsGeneralTitle,
				style: {
					size: "subtitle",
					weight: "semibold"
				}
			},
			noticeLine("data.settingsNotice", "data.settingsNoticeStyle"),
			{
				type: "toggle",
				label: t.settingsEnabled,
				bind: "data.settings.enabled",
				onChange: "settings-enabled"
			},
			{
				type: "segmented",
				label: t.settingsTransport,
				bind: "data.settings.transport",
				options: { $: "data.transportOptions" },
				onChange: "settings-transport"
			},
			{
				type: "toggle",
				label: t.settingsStrip,
				bind: "data.settings.showComposerQuota",
				onChange: "settings-strip"
			}
		]),
		card([
			{
				type: "form",
				label: t.settingsNetworkTitle,
				submit: "settings-network",
				submitLabel: t.settingsSaveNetwork,
				children: [{
					type: "textField",
					label: t.settingsBaseUrl,
					bind: "data.form.settings.baseURL",
					required: true,
					maxLength: 2048,
					placeholder: DEFAULT_BASE_URL
				}, {
					type: "textField",
					label: t.settingsProxyUrl,
					bind: "data.form.settings.proxyURL",
					maxLength: 2048,
					placeholder: t.settingsProxyPlaceholder
				}]
			},
			{
				type: "text",
				text: { $: "data.proxyCredentialHint" },
				tone: "muted",
				style: { size: "caption" }
			},
			{
				type: "text",
				text: t.settingsHint,
				tone: "muted",
				style: { size: "caption" }
			}
		]),
		{
			type: "actions",
			items: [{
				label: t.settingsOpenPlugins,
				action: "open-plugin-settings",
				icon: "settings"
			}]
		}
	])]
});
function consoleViews(counts) {
	const viewFor = (full) => (scope, caps) => {
		const session = isScope(scope) && typeof scope.sessionId === "string" && scope.sessionId.length > 0;
		const t = COPY[language(caps?.locale)];
		const { total, enabled, single } = counts();
		const accounts = accountsTab(t, session, total, single);
		return {
			v: 2,
			type: "tabs",
			accent: "app",
			items: full ? [
				quotaTab(t, session && !single, total, enabled),
				accounts,
				modelsTab(t),
				settingsTab(t)
			] : [accounts]
		};
	};
	return {
		consoleView: viewFor(true),
		accountsView: viewFor(false)
	};
}
// src/host/dsh-go/console.ts
const QUOTA_TTL_MS = 3e4;
const QUOTA_REFRESH_MS = 6e4;
const QUOTA_POOL_STALE_MS = QUOTA_REFRESH_MS * 2;
const MODEL_TTL_MS = 3e5;
function hasProxyCredentials(raw) {
	if (!raw.trim()) return false;
	try {
		const url = new URL(raw);
		return Boolean(url.username || url.password);
	} catch {
		return false;
	}
}
function displayProxyURL(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return "";
	return hasProxyCredentials(trimmed) ? diagnosticURL(trimmed) : trimmed;
}
const accountNotice = (text, color) => ({
	accountsNotice: text,
	accountsNoticeStyle: noticeStyle(color)
});
const settingsNotice = (text, color) => ({
	settingsNotice: text,
	settingsNoticeStyle: noticeStyle(color)
});
const freshState$1 = /* @__PURE__ */ __name(() => ({
	modelQuery: "",
	modelPage: 0,
	modelFilter: "all"
}), "freshState");
function installDshGoConsole(ctx, options) {
	ctx.inject([
		"dshGo",
		"opencodeGoUsage",
		"opencodeGoModels"
	], (ready) => {
		const bridge = ready.get("dshGo");
		const usage = ready.get("opencodeGoUsage");
		const models = ready.get("opencodeGoModels");
		const now = options.now ?? (() => Date.now());
		const stripListeners = /* @__PURE__ */ new Set();
		const { listeners, stateFor, subscribe, notify: notifyPanels } = panelScopes(ready, freshState$1, ({ consoleOpen, emit, scope, locale }) => emit(build(scope, locale, consoleOpen)));
		const config = () => options.current();
		const sessionFor = (scope) => {
			if (typeof scope.sessionId !== "string" || scope.sessionId.length === 0) return void 0;
			try {
				return options.accountManager.sessionAccount(scope.sessionId);
			} catch {
				return;
			}
		};
		const activeRef = (scope) => sessionFor(scope)?.ref ?? previewRefOf(config());
		const accountForId = (id) => visibleAccounts(config()).find((account) => account.id === id);
		const poolStatus = () => {
			try {
				return options.accountManager.readPool();
			} catch {
				return {
					accounts: [],
					eligibleRefs: [],
					configuredCount: 0,
					ready: false,
					coolingRefs: [],
					loads: []
				};
			}
		};
		const stripFor = (scope, locale) => {
			const ref = activeRef(scope);
			return stripPayload(config(), ref, quotas.get(ref), locale);
		};
		const previewRef = (scope) => {
			const id = stateFor(scope).previewId;
			if (id !== void 0) {
				const account = accountForId(id);
				if (account && account.enabled !== false) return account.apiKeyEnv;
			}
			return activeRef(scope);
		};
		const notify = (only) => {
			notifyPanels(only);
			const key = only && scopeKey(only);
			for (const listener of stripListeners) {
				if (key !== void 0 && scopeKey(listener.scope) !== key) continue;
				try {
					listener.emit(stripFor(listener.scope, listener.locale));
				} catch {}
			}
		};
		const quotas = panelCache(ready, {
			ttl: QUOTA_TTL_MS,
			now,
			notify,
			failure(error, previous) {
				const failure = remoteErrorOf(error);
				const details = failure?.code === "opencode-go/usage-unavailable" ? failure.details : void 0;
				return failedReading(previous, details?.missingCredential ? "missing" : "unavailable", details);
			}
		});
		const catalog = panelCache(ready, {
			ttl: MODEL_TTL_MS,
			now,
			notify,
			failure: (_error, previous) => ({
				value: previous.value,
				at: now(),
				error: true
			})
		});
		const readQuota = (ref, force = false) => ref ? quotas.load(ref, force, () => usage.readAccount(ref)) : void 0;
		const eligiblePoolRefs = () => {
			const accountRefs = new Set(visibleAccounts(config()).map((account) => account.apiKeyEnv));
			return [...new Set(poolStatus().eligibleRefs.filter((ref) => accountRefs.has(ref)))];
		};
		const readScopeQuota = (scope, force = false) => {
			const refs = /* @__PURE__ */ new Set([activeRef(scope), previewRef(scope)]);
			const eligible = eligiblePoolRefs();
			if (eligible.length >= 2) for (const ref of eligible) refs.add(ref);
			for (const ref of refs) readQuota(ref, force);
		};
		const readModels = (force = false) => catalog.load("catalog", force, () => models.read());
		let loadTimer;
		let quotaTimer;
		const interestedRefs = () => {
			const refs = /* @__PURE__ */ new Set();
			if (visibleAccounts(config()).length === 0) return refs;
			let anyConsoleOpen = false;
			for (const listener of listeners) {
				if (!listener.consoleOpen) continue;
				anyConsoleOpen = true;
				refs.add(activeRef(listener.scope));
				refs.add(previewRef(listener.scope));
			}
			if (anyConsoleOpen) {
				const eligible = eligiblePoolRefs();
				if (eligible.length >= 2) for (const ref of eligible) refs.add(ref);
			}
			if (config().showComposerQuota) for (const listener of stripListeners) refs.add(activeRef(listener.scope));
			return refs;
		};
		const refreshInterested = () => {
			for (const ref of interestedRefs()) readQuota(ref);
		};
		const syncQuotaTimer = () => {
			const showLoads = listeners.size > 0 && config().accounts.length > 1;
			if (showLoads && !loadTimer) {
				loadTimer = setInterval(notifyPanels, 3e3);
				loadTimer.unref();
			} else if (!showLoads && loadTimer) {
				clearInterval(loadTimer);
				loadTimer = void 0;
			}
			if (!([...listeners].some((listener) => listener.consoleOpen) || config().showComposerQuota && stripListeners.size > 0)) {
				if (quotaTimer !== void 0) {
					clearInterval(quotaTimer);
					quotaTimer = void 0;
				}
				return;
			}
			if (quotaTimer !== void 0) return;
			quotaTimer = setInterval(() => {
				refreshInterested();
				notify();
			}, QUOTA_REFRESH_MS);
			quotaTimer.unref();
		};
		ready.effect(() => () => {
			if (loadTimer) clearInterval(loadTimer);
			stripListeners.clear();
			if (quotaTimer) clearInterval(quotaTimer);
		});
		function build(scope, locale, consoleOpen) {
			const t = COPY[locale];
			const state = stateFor(scope);
			const cfg = config();
			const session = sessionFor(scope);
			const ref = session?.ref ?? previewRefOf(cfg);
			const accounts = visibleAccounts(cfg);
			const accountMode = accountModeOf(cfg);
			const single = accountMode === "single";
			const pool = poolStatus();
			const { rows, activeRow, focused, details, accountList, eligibleRefs, readyCount, poolSummaryTag, poolSummaryTone, poolReadyValue, poolLoadValue } = accountData(accounts, ref, state.accountId, pool, t, single);
			if (state.accountId !== focused?.id || state.rename === focused?.label) state.rename = void 0;
			state.accountId = focused?.id;
			const enabledRows = rows.filter((row) => row.enabled);
			const previewAccount = enabledRows.find((row) => row.id === state.previewId) ?? (activeRow?.enabled ? activeRow : void 0) ?? enabledRows[0] ?? activeRow ?? rows[0];
			if (state.previewId && !enabledRows.some((row) => row.id === state.previewId)) state.previewId = void 0;
			const previewId = previewAccount?.id ?? "";
			const preview = quotas.get(accounts.find((account) => account.id === previewId)?.apiKeyEnv ?? ref);
			const failure = preview?.error;
			const error = failure === "missing" ? t.missingCredential : failure === "unavailable" ? t.unavailable : void 0;
			const currentNow = now();
			const quota = quotaProgress(preview?.value, locale, currentNow, error);
			const poolAverage = poolAveragePercents(eligibleRefs, (poolRef) => {
				const entry = quotas.get(poolRef);
				if (!entry?.value || entry.error || !entry.at) return void 0;
				if (currentNow - entry.at >= QUOTA_POOL_STALE_MS) return void 0;
				return entry.value;
			});
			const quotaResets = [
				[t.quotaReset5h, quota[0]?.resetText ?? "—"],
				[t.quotaResetWeek, quota[1]?.resetText ?? "—"],
				[t.quotaResetMonth, quota[2]?.resetText ?? "—"]
			];
			if (poolAverage) quotaResets.push({
				label: t.poolAverageLabel(eligibleRefs.length),
				value: poolAverage.map((pct) => `${pct}%`).join(" · "),
				tone: "info"
			});
			const sessionNotice = session?.notice;
			const accountName = (ref) => cleanAccountName(accounts.find((account) => account.apiKeyEnv === ref)?.name ?? "") || t.defaultAccount;
			const fallbackNotice = sessionNotice ? t.fallbackNotice(accountName(sessionNotice.fromRef), accountName(sessionNotice.toRef)) : "";
			const quotaNotice = [fallbackNotice, error || state.quotaNotice || updatedText(preview?.at ?? 0, locale, currentNow)].filter(Boolean).join(" · ");
			const quotaNoticeColor = failure ? "amber" : state.quotaNotice ? "green" : fallbackNotice ? "amber" : "gray";
			const scopeLabel = single ? t.single : session?.ref ? t.scopeSession : t.accountsTab;
			const scopeHint = single ? ref ? t.singleHint : t.singleMissing : t.routeHint;
			const settingsFields = consoleOpen ? {
				settings: {
					enabled: cfg.enabled !== false,
					transport: cfg.transport === "http" ? "http" : "websocket",
					showComposerQuota: cfg.showComposerQuota !== false
				},
				transportOptions: [{
					label: t.settingsTransportWs,
					value: "websocket"
				}, {
					label: t.settingsTransportHttp,
					value: "http"
				}],
				...state.settingsNotice ?? settingsNotice("", "gray"),
				proxyCredentialHint: hasProxyCredentials(cfg.proxyURL) ? t.settingsProxyRedacted : ""
			} : {};
			return {
				accountMode,
				accountModes: [{
					label: t.single,
					value: "single"
				}, {
					label: t.smart,
					value: "smart"
				}],
				scopeLabel,
				scopeHint,
				scopeLine: `${scopeLabel} · ${scopeHint}`,
				accountLabel: activeRow?.label ?? (single && rows.length ? t.singleMissing : t.defaultAccount),
				poolSummaryTag: single ? t.single : poolSummaryTag,
				poolSummaryTone: single ? readyCount ? "good" : "muted" : poolSummaryTone,
				poolReadyValue,
				poolLoadValue,
				poolLoadCaption: t.poolLoadCaption,
				quotaNotice,
				quotaNoticeColor,
				quotaNoticeStyle: noticeStyle(quotaNoticeColor),
				...state.accountNotice ?? accountNotice(rows.length ? "" : t.accountsEmptyHint, "gray"),
				quota,
				quotaResets,
				previewAccountId: previewId,
				previewAccountLabel: previewAccount?.label ?? t.defaultAccount,
				previewOptions: enabledRows.map((row) => ({
					label: row.label,
					value: row.id
				})),
				accountOptions: rows.map((row) => ({
					label: row.enabled ? row.label : `${row.label} (${t.poolDisabled})`,
					value: row.id
				})),
				accountList,
				focusedAccountId: focused?.id ?? "",
				focusedAccountTitle: focused?.label ?? t.accountDetails,
				accountsSummary: rows.length === 0 ? t.noAccounts : single ? scopeHint : t.poolSummary(readyCount, rows.length),
				accountRows: rows,
				focusedAccount: details,
				focusedEnabled: focused?.enabled === true,
				...modelData(state, locale, cfg, catalog.get("catalog"), currentNow),
				...settingsFields,
				form: {
					add: {
						name: "",
						key: ""
					},
					rename: state.rename ?? focused?.label ?? "",
					key: "",
					...consoleOpen ? { settings: {
						baseURL: cfg.baseURL,
						proxyURL: displayProxyURL(cfg.proxyURL)
					} } : {}
				}
			};
		}
		const publishAccountNotice = (scope, text, color, publish = true) => {
			const patch = accountNotice(text, color);
			stateFor(scope).accountNotice = patch;
			if (publish) notify();
			return { patch };
		};
		const removeFocused = (scope, event, locale) => {
			const t = COPY[locale];
			const state = stateFor(scope);
			if (!(event.value?.confirmed === true)) return void 0;
			const account = accountForId(state.accountId ?? "");
			if (!account) return publishAccountNotice(scope, t.removeFailed, "red", false);
			return {
				pending: {
					label: locale === "zh" ? "正在删除账号…" : "Removing account…",
					timeoutMs: 2e4
				},
				result: async () => {
					if (await options.accountManager.execute({
						kind: "remove",
						ref: account.apiKeyEnv
					}) === "applied") {
						state.accountId = void 0;
						state.previewId = void 0;
						state.rename = void 0;
						const remaining = visibleAccounts(config()).filter((entry) => entry.apiKeyEnv !== account.apiKeyEnv);
						const ref = activeRef(scope);
						const nextFocused = remaining.find((entry) => entry.apiKeyEnv === ref) ?? remaining[0];
						const nextRename = nextFocused ? cleanAccountName(nextFocused.name) || COPY[locale].defaultAccount : "";
						const noticeText = remaining.length === 0 ? t.removedRefresh : t.removed;
						const { patch } = publishAccountNotice(scope, noticeText, "green");
						if (nextFocused) readQuota(nextFocused.apiKeyEnv, true);
						syncQuotaTimer();
						return [{
							type: "patch",
							data: {
								...patch,
								form: {
									rename: nextRename,
									key: ""
								}
							}
						}, {
							type: "toast",
							text: t.removed
						}];
					}
					return publishAccountNotice(scope, t.removeFailed, "red");
				}
			};
		};
		const switchAccount = (scope, event, preview) => {
			const state = stateFor(scope);
			const t = COPY[language(event.locale)];
			const account = preview && !state.previewId ? visibleAccounts(config()).find((row) => row.apiKeyEnv === activeRef(scope)) : accountForId((preview ? state.previewId : state.accountId) ?? "");
			if (account?.enabled === false) return { toast: t.switchDisabled };
			if (typeof scope.sessionId !== "string" || !scope.sessionId || !account) return { toast: t.switchFailed };
			if (preview && account.apiKeyEnv === activeRef(scope)) return { toast: t.alreadyCurrent };
			try {
				options.accountManager.selectSession(scope.sessionId, account.apiKeyEnv);
			} catch {
				return { toast: t.switchFailed };
			}
			if (state.accountId !== account.id) state.rename = void 0;
			state.accountId = account.id;
			state.previewId = void 0;
			if (preview) state.quotaNotice = t.switched;
			else state.accountNotice = accountNotice(t.switched, "green");
			notify(preview ? void 0 : scope);
			readQuota(activeRef(scope), true);
			syncQuotaTimer();
			return { toast: t.switched };
		};
		const turnModelPage = (scope, offset) => {
			const state = stateFor(scope);
			state.modelPage = modelPage(state, catalog.get("catalog"), config(), offset).page;
			notify(scope);
		};
		const setModelVisibility = async (scope, event, selection) => {
			const t = COPY[language(event.locale)];
			const settings = ready.get("settings");
			const row = settings?.describe().find((row) => row.ns === PROFILE_ENTRY_ID);
			if (!settings || !row) return { toast: t.toggleFailed };
			const cfg = row.value;
			const { filtered, pageModels } = modelPage(stateFor(scope), catalog.get("catalog"), cfg);
			const bulk = typeof selection === "boolean";
			const next = bulk ? selection : selection.startsWith("on:");
			const targets = bulk ? filtered : pageModels.filter((model) => {
				return selection === (isModelEnabled(model, cfg) ? "off:" : "on:") + model.id;
			});
			if (!targets.length) return { toast: t.toggleFailed };
			const ops = targets.map((model) => ({
				op: "set",
				path: ["modelVisibility", model.id],
				value: next
			}));
			try {
				await settings.mutate(row.ns, ops, row.revision);
				notify();
				return { toast: bulk ? t.allUpdated : t.toggled };
			} catch {
				notify();
				return { toast: t.toggleFailed };
			}
		};
		const publishSettingsNotice = (scope, text, color, publish = true) => {
			const patch = settingsNotice(text, color);
			stateFor(scope).settingsNotice = patch;
			if (publish) notify();
			return { patch };
		};
		const mutateSettings = async (scope, event, ops, rollbackPatch, successPatch) => {
			const t = COPY[language(event.locale)];
			const settings = ready.get("settings");
			const row = settings?.describe().find((entry) => entry.ns === PROFILE_ENTRY_ID);
			const rollback = () => typeof rollbackPatch === "function" ? rollbackPatch() : rollbackPatch;
			if (!settings || !row) {
				const { patch } = publishSettingsNotice(scope, t.settingsSaveFailed, "red");
				return {
					patch: {
						...patch,
						...rollback()
					},
					toast: t.settingsSaveFailed
				};
			}
			try {
				await settings.mutate(row.ns, ops, row.revision);
				const { patch } = publishSettingsNotice(scope, t.settingsSaved, "green");
				syncQuotaTimer();
				refreshInterested();
				return {
					patch: {
						...patch,
						...successPatch
					},
					toast: t.settingsSaved
				};
			} catch {
				const { patch } = publishSettingsNotice(scope, t.settingsSaveFailed, "red");
				return {
					patch: {
						...patch,
						...rollback()
					},
					toast: t.settingsSaveFailed
				};
			}
		};
		const actions = panelActions({
			"refresh-quota": (scope, event) => {
				readScopeQuota(scope, true);
				return {
					refresh: true,
					toast: COPY[language(event.locale)].refreshStarted
				};
			},
			"refresh-view": () => ({ refresh: true }),
			"refresh-models": (_scope, event) => {
				readModels(true);
				return { toast: COPY[language(event.locale)].refreshStarted };
			},
			"preview-account": (scope, event) => {
				const state = stateFor(scope);
				const id = eventString(event, "value");
				const account = id ? accountForId(id) : void 0;
				if (id && (!account || account.enabled === false)) return void 0;
				state.previewId = id || void 0;
				state.quotaNotice = void 0;
				const ref = previewRef(scope);
				readQuota(ref);
				notify(scope);
			},
			"focus-account": (scope, event) => {
				const state = stateFor(scope);
				const id = eventString(event, "id") || eventString(event, "value");
				const account = id ? accountForId(id) : void 0;
				if (!account) return void 0;
				const locale = language(event.locale);
				state.accountId = account.id;
				state.rename = void 0;
				state.accountNotice = void 0;
				notify(scope);
				const label = cleanAccountName(account.name) || COPY[locale].defaultAccount;
				return { patch: {
					focusedAccountId: account.id,
					focusedAccountTitle: label,
					focusedEnabled: account.enabled !== false,
					...accountNotice(accountModeOf(config()) === "single" ? COPY[locale].singleHint : COPY[locale].routeHint, "gray"),
					form: {
						rename: label,
						key: ""
					}
				} };
			},
			"switch-preview": (scope, event) => switchAccount(scope, event, true),
			"set-session-account": (scope, event) => switchAccount(scope, event, false),
			"set-account-mode": async (scope, event) => {
				const mode = eventString(event, "value");
				const t = COPY[language(event.locale)];
				if (mode !== "single" && mode !== "smart") return { toast: t.poolChangeFailed };
				if (await options.accountManager.execute({
					kind: "set-account-mode",
					mode
				}) !== "applied") return {
					patch: { accountMode: accountModeOf(config()) },
					toast: t.poolChangeFailed
				};
				stateFor(scope).accountNotice = void 0;
				stateFor(scope).previewId = void 0;
				notify();
				return { refresh: true };
			},
			"select-single-account": async (scope, event) => {
				const t = COPY[language(event.locale)];
				const state = stateFor(scope);
				const account = accountForId(state.accountId ?? "");
				if (!account || accountModeOf(config()) !== "single") return { toast: t.switchFailed };
				if (await options.accountManager.execute({
					kind: "select-single-account",
					ref: account.apiKeyEnv
				}) !== "applied") return { toast: t.switchFailed };
				state.previewId = void 0;
				state.accountNotice = accountNotice(t.switched, "green");
				notify();
				readQuota(account.apiKeyEnv, true);
				return {
					toast: t.switched,
					refresh: true
				};
			},
			"set-account-enabled": async (scope, event) => {
				const t = COPY[language(event.locale)];
				const account = accountForId(stateFor(scope).accountId ?? "");
				const value = eventBoolean(event);
				if (!account || value === void 0) return publishAccountNotice(scope, t.poolChangeFailed, "red", false);
				if (await options.accountManager.execute({
					kind: "set-account-enabled",
					ref: account.apiKeyEnv,
					value
				}) === "applied") return publishAccountNotice(scope, t.routeHint, "green");
				notify();
				return {
					patch: { focusedEnabled: account.enabled !== false },
					toast: t.poolChangeFailed
				};
			},
			"model-search": (scope, event) => {
				const state = stateFor(scope);
				state.modelQuery = eventString(event, "value");
				state.modelPage = 0;
				notify(scope);
			},
			"model-filter": (scope, event) => {
				const value = eventString(event, "value");
				if (value !== "all" && value !== "on" && value !== "off") return void 0;
				const state = stateFor(scope);
				state.modelFilter = value;
				state.modelPage = 0;
				notify(scope);
			},
			"models-auto-enable": async (_scope, event) => {
				const next = eventBoolean(event);
				if (next === void 0) return void 0;
				const t = COPY[language(event.locale)];
				const failed = () => ({
					patch: { autoEnableNewModels: config().autoEnableNewModels !== false },
					toast: t.toggleFailed
				});
				const entry = catalog.get("catalog");
				if (!ready.get("settings")?.describe().some((row) => row.ns === "opencode-go") || !entry || entry.pending) return failed();
				await readModels(true);
				if (catalog.get("catalog") !== entry || !entry.value || entry.pending || entry.error || entry.value.stale) return failed();
				const settings = ready.get("settings");
				const row = settings?.describe().find((entry) => entry.ns === PROFILE_ENTRY_ID);
				if (!settings || !row) return failed();
				const ops = autoEnableModelOps(entry.value.models, row.value, next);
				try {
					await settings.mutate(row.ns, ops, row.revision);
					notify();
					return { toast: t.settingsSaved };
				} catch {
					notify();
					return failed();
				}
			},
			"models-prev": (scope) => turnModelPage(scope, -1),
			"models-next": (scope) => turnModelPage(scope, 1),
			"models-toggle": (scope, event) => {
				const ids = eventStrings(event);
				const selection = ids ? ids.length === 1 ? ids[0] : "" : eventString(event, "value");
				if (!selection) return void 0;
				return setModelVisibility(scope, event, selection);
			},
			"models-all-on": (scope, event) => setModelVisibility(scope, event, true),
			"models-all-off": (scope, event) => setModelVisibility(scope, event, false),
			"rename-account": async (scope, event) => {
				const state = stateFor(scope);
				const t = COPY[language(event.locale)];
				const name = formValue(event, "rename");
				const account = accountForId(state.accountId ?? "");
				if (!account || typeof name !== "string" || name.trim().length === 0 || name.trim().length > 80) return { toast: t.accountRenameFailed };
				const applied = await options.accountManager.execute({
					kind: "rename",
					ref: account.apiKeyEnv,
					name: name.trim()
				}) === "applied";
				const cleaned = cleanAccountName(name.trim());
				if (applied && state.accountId === account.id) state.rename = cleaned || name.trim();
				const toast = applied ? t.accountRenamed : t.accountRenameFailed;
				publishAccountNotice(scope, toast, applied ? "green" : "red");
				return { toast };
			},
			"replace-key": (scope, event) => {
				const state = stateFor(scope);
				const locale = language(event.locale);
				const t = COPY[locale];
				const key = formValue(event, "key");
				const account = accountForId(state.accountId ?? "");
				return {
					pending: {
						label: locale === "zh" ? "正在更新 Key…" : "Updating key…",
						timeoutMs: 2e4
					},
					result: async () => {
						const failed = () => {
							const { patch } = publishAccountNotice(scope, t.accountKeyReplaceFailed, "red");
							return { patch: {
								...patch,
								form: { key: "" }
							} };
						};
						const parsed = typeof key === "string" ? normalizeApiKey(key) : { ok: false };
						if (!account || !parsed.ok || typeof key !== "string" || key.length > 400) return failed();
						const previous = quotas.get(account.apiKeyEnv);
						let status;
						try {
							status = await options.accountManager.execute({
								kind: "replace-key",
								ref: account.apiKeyEnv,
								key: parsed.value
							});
						} catch {
							status = "rejected";
						}
						if (status === "applied") {
							if (previous === quotas.get(account.apiKeyEnv)) {
								quotas.invalidate((ref) => ref === account.apiKeyEnv);
								refreshInterested();
							}
							const { patch } = publishAccountNotice(scope, t.accountKeyReplaced, "green");
							return {
								patch: {
									...patch,
									form: { key: "" }
								},
								toast: t.accountKeyReplaced
							};
						}
						return failed();
					}
				};
			},
			"add-account": (scope, event) => {
				const locale = language(event.locale);
				const t = COPY[locale];
				const before = visibleAccounts(config()).length;
				const name = formValue(event, "add.name");
				const key = formValue(event, "add.key");
				return {
					pending: {
						label: locale === "zh" ? "正在添加账号…" : "Adding account…",
						timeoutMs: 2e4
					},
					result: async () => {
						const failed = () => {
							const { patch } = publishAccountNotice(scope, t.addFailed, "red");
							return { patch: {
								...patch,
								form: { add: { key: "" } }
							} };
						};
						const parsed = typeof key === "string" ? normalizeApiKey(key) : { ok: false };
						if (typeof name !== "string" || name.trim().length === 0 || name.trim().length > 80 || !parsed.ok || typeof key !== "string" || key.length > 400) return failed();
						const id = randomUUID().replaceAll("-", "");
						let status;
						try {
							status = await options.accountManager.execute({
								kind: "add",
								id,
								name: name.trim(),
								key: parsed.value
							});
						} catch {
							status = "rejected";
						}
						if (status !== "applied") return failed();
						const message = before === 0 ? t.addedRefresh : before === 1 ? t.addedRefreshMulti : t.addedSelect;
						const { patch } = publishAccountNotice(scope, message, "green");
						readScopeQuota(scope, true);
						syncQuotaTimer();
						return [{
							type: "patch",
							data: {
								...patch,
								form: { add: {
									name: "",
									key: ""
								} }
							}
						}, {
							type: "toast",
							text: t.added
						}];
					}
				};
			},
			"remove-account": (scope, event) => removeFocused(scope, event, language(event.locale)),
			"settings-enabled": (scope, event) => {
				const value = eventBoolean(event);
				if (value === void 0) return void 0;
				return mutateSettings(scope, event, [{
					op: "set",
					path: ["enabled"],
					value
				}], { settings: { enabled: config().enabled !== false } });
			},
			"settings-transport": (scope, event) => {
				const value = eventString(event, "value");
				if (value !== "websocket" && value !== "http") return void 0;
				return mutateSettings(scope, event, [{
					op: "set",
					path: ["transport"],
					value
				}], { settings: { transport: config().transport === "http" ? "http" : "websocket" } });
			},
			"settings-strip": (scope, event) => {
				const value = eventBoolean(event);
				if (value === void 0) return void 0;
				return mutateSettings(scope, event, [{
					op: "set",
					path: ["showComposerQuota"],
					value
				}], { settings: { showComposerQuota: config().showComposerQuota !== false } });
			},
			"settings-network": async (scope, event) => {
				const t = COPY[language(event.locale)];
				const rawBase = formValue(event, "settings.baseURL");
				const rawProxy = formValue(event, "settings.proxyURL");
				const currentCfg = config();
				let baseURL;
				let proxyURL;
				try {
					if (typeof rawBase !== "string" || !rawBase.trim()) throw new Error("missing baseURL");
					baseURL = assertBaseURL(rawBase.trim());
					const trimmedProxy = typeof rawProxy === "string" ? rawProxy.trim() : "";
					if (!trimmedProxy) proxyURL = "";
					else {
						const parsedProxy = assertProxyURL(trimmedProxy);
						proxyURL = hasProxyCredentials(currentCfg.proxyURL) && !hasProxyCredentials(parsedProxy) && diagnosticURL(parsedProxy) === diagnosticURL(currentCfg.proxyURL) ? currentCfg.proxyURL : parsedProxy;
					}
				} catch {
					const { patch } = publishSettingsNotice(scope, t.settingsInvalidUrl, "red");
					return {
						patch,
						toast: t.settingsInvalidUrl
					};
				}
				return mutateSettings(scope, event, [{
					op: "set",
					path: ["baseURL"],
					value: baseURL
				}, {
					op: "set",
					path: ["proxyURL"],
					value: proxyURL
				}], () => {
					const persisted = config();
					return {
						proxyCredentialHint: hasProxyCredentials(persisted.proxyURL) ? t.settingsProxyRedacted : "",
						form: { settings: {
							baseURL: persisted.baseURL,
							proxyURL: displayProxyURL(persisted.proxyURL)
						} }
					};
				}, {
					proxyCredentialHint: hasProxyCredentials(proxyURL) ? t.settingsProxyRedacted : "",
					form: { settings: {
						baseURL,
						proxyURL: displayProxyURL(proxyURL)
					} }
				});
			},
			"open-plugin-settings": () => ({ open: "plugins" })
		});
		const watchSession = sessionSubscriptions(ready, options.accountManager, (scope) => {
			notify(scope);
			if (visibleAccounts(config()).length === 0) return;
			if ([...listeners].some((listener) => listener.consoleOpen && listener.scope.sessionId === scope.sessionId) || config().showComposerQuota && [...stripListeners].some((listener) => listener.scope.sessionId === scope.sessionId)) readQuota(activeRef(scope));
		});
		const data = (consoleOpen) => (scope, emit, caps) => {
			const normalized = isScope(scope) ? scope : {};
			const locale = language(caps?.locale);
			const release = watchSession(normalized);
			const unsubscribe = subscribe({
				consoleOpen,
				scope: normalized,
				emit,
				locale
			});
			syncQuotaTimer();
			if (consoleOpen && visibleAccounts(config()).length > 0) readScopeQuota(normalized);
			if (consoleOpen) readModels();
			return () => {
				release();
				unsubscribe();
				syncQuotaTimer();
			};
		};
		const { consoleView, accountsView } = consoleViews(() => {
			const all = visibleAccounts(config());
			return {
				total: all.length,
				single: accountModeOf(config()) === "single",
				enabled: all.filter((account) => account.enabled !== false).length
			};
		});
		bridge.panel("go-console", {
			view: consoleView,
			data: data(true),
			actions
		});
		bridge.panel("go-accounts", {
			view: accountsView,
			data: data(false),
			actions
		});
		bridge.strip("go-quota", (scope, emit, caps) => {
			const normalized = isScope(scope) ? scope : {};
			const locale = language(caps?.locale);
			const listener = {
				scope: normalized,
				emit,
				locale
			};
			const release = watchSession(normalized);
			stripListeners.add(listener);
			try {
				emit(stripFor(normalized, locale));
			} catch {}
			syncQuotaTimer();
			if (config().showComposerQuota && visibleAccounts(config()).length > 0) readQuota(activeRef(normalized));
			return () => {
				release();
				stripListeners.delete(listener);
				syncQuotaTimer();
			};
		});
		ready.on("opencode-go/account-health-updated", () => {
			notify();
			refreshInterested();
		});
		watchPanelInputs(ready, config, (networkChanged, changed) => {
			quotas.invalidate((ref) => networkChanged || changed.has(ref));
			if (networkChanged) {
				catalog.invalidate();
				if ([...listeners].some((listener) => listener.consoleOpen)) readModels();
			}
			notify();
			syncQuotaTimer();
			refreshInterested();
		});
	});
}
// src/host/dsh-go/usage.ts
const USAGE_TTL_MS = 6e4;
const USAGE_TABLE_ROWS = 8;
const USAGE_CHART_MAX_POINTS = 60;
const USAGE_COPY_MODELS = 5;
const freshState = () => ({ range: "7d" });
function parseBigIntSafe(value) {
	try {
		return BigInt(value);
	} catch {
		return 0n;
	}
}
function rangeDays(range) {
	switch (range) {
		case "today": return 1;
		case "7d": return 7;
		case "30d": return 30;
		case "90d": return 90;
	}
}
function rangeLabel(range, locale) {
	const t = COPY[locale];
	switch (range) {
		case "today": return t.usageRangeToday;
		case "7d": return t.usageRange7d;
		case "30d": return t.usageRange30d;
		case "90d": return t.usageRange90d;
	}
}
function buildDailyChart(days, locale) {
	const t = COPY[locale];
	if (!days || days.length === 0) return {
		categories: [],
		series: [],
		unit: "",
		caption: t.usageDailyChart
	};
	const stride = days.length > USAGE_CHART_MAX_POINTS ? Math.ceil(days.length / USAGE_CHART_MAX_POINTS) : 1;
	const buckets = [];
	for (let i = 0; i < days.length; i += stride) {
		let sum = 0n;
		for (let j = i; j < Math.min(days.length, i + stride); j++) sum += parseBigIntSafe(days[j].tokens);
		const label = days[i].day.length >= 10 ? days[i].day.slice(5) : days[i].day;
		buckets.push({
			label,
			tokens: sum
		});
	}
	let peak = 0n;
	for (const bucket of buckets) if (bucket.tokens > peak) peak = bucket.tokens;
	if (peak <= 0n) return {
		categories: [],
		series: [],
		unit: "",
		caption: t.usageDailyChart
	};
	const divisor = peak >= 10000000n ? 1e6 : peak >= 10000n ? 1e3 : 1;
	const unit = divisor === 1e6 ? "M" : divisor === 1e3 ? "K" : "";
	const values = buckets.map((bucket) => Math.round(Number(bucket.tokens) / divisor * 10) / 10);
	const peakText = formatNumber(peak.toString(), locale, true);
	const title = stride > 1 ? t.usageBucketChart(stride) : t.usageDailyChart;
	const peakLabel = stride > 1 ? t.usageBucketPeak(stride, peakText) : t.usagePeak(peakText);
	return {
		categories: buckets.map((bucket) => bucket.label),
		series: [{
			name: stride > 1 ? title : t.usageTokens,
			values
		}],
		unit,
		caption: `${title} · ${peakLabel}`
	};
}
function buildUsageSummary(accountName, range, report, locale) {
	const t = COPY[locale];
	const lines = [
		`OpenCode Go · ${cleanAccountName(accountName) || t.defaultAccount} (${rangeLabel(range, locale)})`,
		`${t.usageSpend}: ${formatMoney(report.totals.costMicroCents, locale)} | ${t.usageTokens}: ${formatNumber(report.totals.tokens, locale, true)} | ${t.usageRequests}: ${formatNumber(report.totals.requests, locale)} | ${t.usageCacheHit}: ${cacheHitRateOf(report.totals).toFixed(1)}%`,
		`${t.usageInputOutput}: ${formatNumber(report.totals.inputTokens, locale, true)} / ${formatNumber(report.totals.outputTokens, locale, true)} | ${t.usageCacheReadWrite}: ${formatNumber(report.totals.cacheReadTokens, locale, true)} / ${formatNumber(report.totals.cacheWriteTokens, locale, true)}`
	];
	const topModels = report.byModel.slice(0, USAGE_COPY_MODELS);
	if (topModels.length > 0) {
		lines.push(`${t.usageByModel}:`);
		for (const row of topModels) lines.push(`- ${row.model || row.provider}: ${formatNumber(row.requests, locale)} / ${formatNumber(row.tokens, locale, true)} / ${formatMoney(row.costMicroCents, locale)}`);
	}
	lines.push(`${t.usageGenerated} · ${t.usageUpdated(clockLabel(report.generatedAt, locale))}`);
	return lines.join("\n");
}
function errorText(reason, locale) {
	const t = COPY[locale];
	switch (reason) {
		case "missing-credential": return t.usageErrorMissing;
		case "credential-unavailable": return t.usageErrorCredential;
		case "invalid-proxy": return t.usageErrorProxy;
		case "permission-denied": return t.usageErrorPermission;
		case "upstream": return t.usageErrorUpstream;
		case "network": return t.usageErrorNetwork;
		case "timeout": return t.usageErrorTimeout;
		case "invalid-response": return t.usageErrorInvalid;
		case "unsupported-gateway": return t.usageErrorUnsupported;
		default: return t.usageErrorUnknown;
	}
}
function installDshGoUsage(ctx, options) {
	ctx.inject(["dshGo", "opencodeGoAnalytics"], (ready) => {
		const bridge = ready.get("dshGo");
		const analytics = ready.get("opencodeGoAnalytics");
		const now = options.now ?? (() => Date.now());
		const { listeners, stateFor, subscribe, notify } = panelScopes(ready, freshState, ({ emit, scope, locale }) => emit(build(scope, locale)));
		const config = () => options.current();
		const sessionRef = (scope) => {
			if (typeof scope.sessionId !== "string" || scope.sessionId.length === 0) return void 0;
			try {
				return options.accountManager.sessionAccount(scope.sessionId).ref;
			} catch {
				return;
			}
		};
		const activeRef = (scope) => sessionRef(scope) ?? previewRefOf(config());
		const selectedAccount = (scope) => {
			const accounts = visibleAccounts(config());
			const state = stateFor(scope);
			const explicit = state.accountId ? accounts.find((account) => account.id === state.accountId) : void 0;
			if (explicit) return explicit;
			const enabled = accounts.filter((account) => account.enabled !== false);
			return enabled.find((account) => account.apiKeyEnv === activeRef(scope)) ?? enabled[0] ?? accounts.find((account) => account.apiKeyEnv === activeRef(scope)) ?? accounts[0];
		};
		const cacheKey = (ref, range) => `${ref}\u0000${range}`;
		const history = panelCache(ready, {
			ttl: USAGE_TTL_MS,
			now,
			notify,
			notifyLoading: true,
			failure(error, previous) {
				const failure = remoteErrorOf(error);
				const details = failure?.code === "opencode-go/analytics-unavailable" ? failure.details : void 0;
				return failedReading(previous, details?.reason ?? "unknown", details);
			}
		});
		const load = (scope, force = false) => {
			const selected = selectedAccount(scope);
			if (!selected) return;
			const accountRef = selected.apiKeyEnv;
			const { range } = stateFor(scope);
			history.load(cacheKey(accountRef, range), force, (signal) => analytics.read({
				accountRef,
				range,
				includeDays: true,
				...force ? { refresh: true } : {}
			}, signal));
		};
		const refresh = (scope) => {
			notify(scope);
			load(scope);
		};
		function build(scope, locale) {
			const t = COPY[locale];
			const state = stateFor(scope);
			const accounts = visibleAccounts(config());
			const selected = selectedAccount(scope);
			const cached = selected && history.get(cacheKey(selected.apiKeyEnv, state.range));
			const report = cached?.value;
			const missing = accounts.length === 0;
			const error = missing ? t.usageErrorMissing : cached?.error ? errorText(cached.error, locale) : "";
			const loading = !missing && (!!cached?.pending || !report && !error);
			const empty = !missing && !loading && !error && (!report || report.totals.requests === "0");
			const accountOptions = accounts.map((account) => {
				const name = cleanAccountName(account.name ?? "") || t.defaultAccount;
				return {
					label: account.enabled === false ? `${name} (${t.poolDisabled})` : name,
					value: account.id
				};
			});
			const rangeOptions = [
				{
					label: t.usageRangeToday,
					value: "today"
				},
				{
					label: t.usageRange7d,
					value: "7d"
				},
				{
					label: t.usageRange30d,
					value: "30d"
				},
				{
					label: t.usageRange90d,
					value: "90d"
				}
			];
			const spanDays = rangeDays(state.range);
			const dailyAvg = report && spanDays > 1 ? t.usageDailyAvg(formatMoney((parseBigIntSafe(report.totals.costMicroCents) / BigInt(spanDays)).toString(), locale)) : "USD";
			const totals = report ? {
				requests: formatNumber(report.totals.requests, locale),
				tokens: formatNumber(report.totals.tokens, locale, true),
				cacheHit: `${cacheHitRateOf(report.totals).toFixed(1)}%`,
				cost: formatMoney(report.totals.costMicroCents, locale),
				dailyAvg
			} : {
				requests: "—",
				tokens: "—",
				cacheHit: "—",
				cost: "—",
				dailyAvg: "USD"
			};
			const chart = buildDailyChart(report?.byDay, locale);
			const tokenBreakdown = report ? [[t.usageInputOutput, `${formatNumber(report.totals.inputTokens, locale, true)} / ${formatNumber(report.totals.outputTokens, locale, true)}`], [t.usageCacheReadWrite, `${formatNumber(report.totals.cacheReadTokens, locale, true)} / ${formatNumber(report.totals.cacheWriteTokens, locale, true)}`]] : [[t.usageInputOutput, "— / —"], [t.usageCacheReadWrite, "— / —"]];
			const rows = (report?.byModel ?? []).slice(0, USAGE_TABLE_ROWS).map((row) => [
				row.model || row.provider,
				formatNumber(row.requests, locale),
				formatNumber(row.tokens, locale, true),
				formatMoney(row.costMicroCents, locale)
			]);
			const updatedAt = report ? t.usageUpdated(clockLabel(report.generatedAt, locale)) : "";
			return {
				loading,
				error,
				notice: error || (empty ? t.usageEmpty : loading ? t.usageLoading : updatedAt || t.usageGenerated),
				noticeStyle: noticeStyle(error ? "red" : empty ? "amber" : "gray"),
				accountId: selected ? selected.id : "",
				accountOptions,
				accountLabel: cleanAccountName(selected?.name ?? "") || t.defaultAccount,
				range: state.range,
				rangeOptions,
				totals,
				chart,
				tokenBreakdown,
				rows,
				generated: updatedAt ? `${t.usageGenerated} · ${updatedAt}` : t.usageGenerated
			};
		}
		const view = (_scope, caps) => {
			const count = visibleAccounts(config()).length;
			const t = COPY[language(caps?.locale)];
			if (count === 0) return {
				v: 2,
				type: "stack",
				accent: "app",
				style: { gap: "S" },
				children: [{
					type: "emptyState",
					icon: "chart",
					title: t.usageNoAccountsTitle,
					message: t.usageNoAccountsMessage,
					action: {
						label: t.usageGoAccounts,
						action: "usage-open-accounts",
						icon: "account"
					}
				}, {
					type: "actions",
					items: [{
						label: t.usageRefresh,
						action: "usage-refresh",
						icon: "refresh"
					}]
				}]
			};
			const metrics = [
				{
					type: "metric",
					label: t.usageSpend,
					value: { $: "data.totals.cost" },
					caption: { $: "data.totals.dailyAvg" }
				},
				{
					type: "metric",
					label: t.usageTokens,
					value: { $: "data.totals.tokens" }
				},
				{
					type: "metric",
					label: t.usageRequests,
					value: { $: "data.totals.requests" }
				},
				{
					type: "metric",
					label: t.usageCacheHit,
					value: { $: "data.totals.cacheHit" }
				}
			];
			return {
				v: 2,
				type: "stack",
				accent: "app",
				style: { gap: "S" },
				children: [
					{
						type: "stack",
						style: {
							card: "tinted",
							padding: "M",
							gap: "S"
						},
						children: [
							...count > 1 ? [{
								type: "select",
								label: t.usageAccount,
								bind: "data.accountId",
								options: { $: "data.accountOptions" },
								onChange: "usage-account"
							}] : [{
								type: "text",
								text: t.usageAccount,
								tone: "muted",
								style: { size: "caption" }
							}, {
								type: "text",
								text: { $: "data.accountLabel" },
								style: {
									size: "body",
									weight: "semibold"
								}
							}],
							{
								type: "segmented",
								label: t.usageRange,
								bind: "data.range",
								options: { $: "data.rangeOptions" },
								onChange: "usage-range"
							},
							{
								type: "text",
								text: { $: "data.notice" },
								tone: "muted",
								style: { $: "data.noticeStyle" }
							}
						]
					},
					{
						type: "stack",
						style: {
							card: "surface",
							padding: "M",
							gap: "S"
						},
						children: [
							{
								type: "grid",
								columns: 2,
								children: metrics
							},
							{ type: "divider" },
							{
								type: "chart",
								kind: "bar",
								categories: { $: "data.chart.categories" },
								series: { $: "data.chart.series" },
								unit: { $: "data.chart.unit" },
								caption: { $: "data.chart.caption" }
							},
							{ type: "divider" },
							{
								type: "keyValue",
								items: { $: "data.tokenBreakdown" }
							}
						]
					},
					{
						type: "stack",
						style: {
							card: "surface",
							padding: "M",
							gap: "S"
						},
						children: [
							{
								type: "text",
								text: t.usageByModel,
								style: {
									size: "subtitle",
									weight: "semibold"
								}
							},
							{
								type: "table",
								columns: [
									t.usageModel,
									t.usageRequests,
									t.usageTokens,
									t.usageSpend
								],
								rows: { $: "data.rows" }
							},
							{
								type: "text",
								text: { $: "data.generated" },
								tone: "muted",
								style: { size: "caption" }
							}
						]
					},
					{
						type: "actions",
						items: [{
							label: t.usageRefresh,
							action: "usage-refresh",
							icon: "refresh"
						}, {
							label: t.usageCopy,
							action: "usage-copy",
							icon: "copy"
						}]
					}
				]
			};
		};
		const actions = panelActions({
			"usage-account": (scope, event) => {
				const state = stateFor(scope);
				const id = eventString(event, "value");
				if (id && visibleAccounts(config()).some((account) => account.id === id)) state.accountId = id;
				refresh(scope);
			},
			"usage-range": (scope, event) => {
				const state = stateFor(scope);
				const value = eventString(event, "value");
				if (value === "today" || value === "7d" || value === "30d" || value === "90d") {
					state.range = value;
					refresh(scope);
				}
			},
			"usage-refresh": (scope, event) => {
				load(scope, true);
				return {
					refresh: true,
					toast: COPY[language(event.locale)].refreshStarted
				};
			},
			"usage-copy": (scope, event) => {
				const locale = language(event.locale);
				const t = COPY[locale];
				const selected = selectedAccount(scope);
				const state = stateFor(scope);
				const report = selected ? history.get(cacheKey(selected.apiKeyEnv, state.range))?.value : void 0;
				if (!selected || !report || report.totals.requests === "0") return { toast: t.usageCopyEmpty };
				return [{
					type: "copy",
					text: buildUsageSummary(selected.name ?? "", state.range, report, locale)
				}, {
					type: "toast",
					text: t.usageCopied
				}];
			},
			"usage-open-accounts": () => ({ open: "panel:go-accounts" })
		});
		const watchSession = sessionSubscriptions(ready, options.accountManager, refresh);
		const data = (scope, emit, caps) => {
			const normalized = isScope(scope) ? scope : {};
			const locale = language(caps?.locale);
			const release = watchSession(normalized);
			const unsubscribe = subscribe({
				scope: normalized,
				emit,
				locale
			});
			load(normalized);
			return () => {
				release();
				unsubscribe();
			};
		};
		watchPanelInputs(ready, config, (networkChanged, changed) => {
			history.invalidate((key) => networkChanged || changed.has(key.split("\0")[0]));
			notify();
			for (const { scope } of listeners) load(scope);
		});
		bridge.panel("go-usage", {
			view,
			data,
			actions
		});
	});
}
// src/host/route-sync.ts
const PLUGIN_NAME = "llm-opencode-go";
async function resolveGoApiKey(ctx, config) {
	const ref = accountRefOf(config);
	if (!accountsOf(config).some((account) => account.apiKeyEnv === ref)) throw new LlmError("OpenCode Go has no selected account", "MISSING_CREDENTIAL");
	return requireApiKey(ref, await resolveCredentialRef(ctx, credentialRef(ref)));
}
function requireApiKey(ref, hit) {
	if (hit) {
		const key = normalizeApiKey(hit);
		if (key.ok) return key.value;
		const problem = key.reason === "empty" ? "is blank" : "contains invalid characters";
		throw new LlmError(`${PLUGIN_NAME}: the API key resolved from ${ref} ${problem}. Set ${ref} to the raw key alone.`, "INVALID_CREDENTIAL");
	}
	throw new LlmError(`llm-opencode-go: no credential; the profile resolves ${ref}, which is not set — store ${ref} through the credentials service or export it`, "MISSING_CREDENTIAL");
}
function probeEnvironment(ctx, ref) {
	const value = launchEnvironmentOf(ctx).get(ref)?.value;
	try {
		return { key: requireApiKey(ref, value) };
	} catch {
		return "unavailable";
	}
}
async function probeCredential(provider, ref) {
	const id = credentialRef(ref);
	if (!(await provider.describe(id)).configured) return "unavailable";
	try {
		return { key: requireApiKey(ref, (await provider.resolve(id))?.value) };
	} catch (error) {
		if (error instanceof LlmError && ["MISSING_CREDENTIAL", "INVALID_CREDENTIAL"].includes(error.code)) return "unavailable";
		throw error;
	}
}
function isOfficialEndpoint(raw) {
	if (!raw) return false;
	try {
		const url = new URL(raw);
		return url.hostname === "opencode.ai" && url.pathname.includes("/go/");
	} catch {
		return false;
	}
}
function installModelDiscovery(ctx, { current, catalogs }) {
	let undiscover;
	try {
		undiscover = ctx.llm.registerModelDiscovery(PROFILE_ENTRY_ID, async (request, signal) => {
			if (request.provider !== "dsh-opencode-go" && !isOfficialEndpoint(request.baseURL)) throw new LlmError("llm-opencode-go discovers only OpenCode Go endpoints; enter this provider's models by hand", "DISCOVERY_UNSUPPORTED");
			return discoverCatalogModels(catalogs.forConfig(current()), signal);
		});
	} catch (error) {
		ctx.logger.error(`llm-opencode-go: not registering model discovery for "${PROFILE_ENTRY_ID}" (${String(error)})`);
	}
	ctx.effect(() => () => {
		undiscover?.();
	});
}
function pickerSettingsKey(cfg) {
	return JSON.stringify([
		cfg.modelVisibility ?? {},
		cfg.modelDefaultEffort ?? {},
		cfg.modelContextWindows ?? {},
		cfg.autoEnableNewModels !== false,
		cfg.knownModelIds ?? [],
		cfg.deferredModelIds ?? [],
		cfg.baseURL,
		cfg.proxyURL,
		cfg.showModelMultiplier !== false
	]);
}
function installRouteSync(ctx, options) {
	const { current, adapter, accountManager } = options;
	const { health } = accountManager;
	const entry = current();
	installModelDiscovery(ctx, options);
	let registration;
	const refreshPickers = () => {
		if (registration) ctx.emit("llm/models-updated", PROVIDER_ID);
	};
	let settingsKey = pickerSettingsKey(entry);
	const policyIdentity = (cfg) => JSON.stringify([accountModeOf(cfg), cfg.retryPolicy]);
	let policyKey = policyIdentity(entry);
	let routeCheck = 0;
	let endpoint = entry.baseURL;
	let credentialProvider = ctx.get("credentials");
	const checkedRefs = /* @__PURE__ */ new Set();
	const syncAdapter = (active) => {
		if (active && !registration) try {
			registration = ctx.llm.registerAdapter([PROVIDER_ID], adapter);
			ctx.logger.info("llm-opencode-go: route registered");
		} catch (error) {
			ctx.logger.error("llm-opencode-go: registration failed (" + String(error) + ")");
		}
		else if (!active && registration) {
			registration();
			registration = void 0;
			const config = current();
			if (!config.enabled || config.accounts.length === enabledAccounts(config).length) adapter.clearConnections();
		}
	};
	const routability = (cfg) => JSON.stringify(enabledAccounts(cfg).map((account) => health.canRoute(cfg, account.apiKeyEnv)));
	const syncRoute = () => {
		const check = ++routeCheck;
		const config = current();
		health.reconcile(config);
		accountManager.capture();
		if (endpoint !== config.baseURL) {
			endpoint = config.baseURL;
			for (const row of config.accounts) health.load.invalidate(row.apiKeyEnv);
		}
		const nextPolicy = policyIdentity(config);
		if (policyKey !== nextPolicy) {
			registration?.replace([PROVIDER_ID]);
			policyKey = nextPolicy;
		}
		const nextKey = pickerSettingsKey(config);
		if (settingsKey !== nextKey) {
			settingsKey = nextKey;
			refreshPickers();
		}
		const credentials = ctx.get("credentials");
		adapter.syncConnections(config);
		const refs = enabledAccounts(config).map((account) => account.apiKeyEnv);
		if (credentials !== credentialProvider) {
			credentialProvider = credentials;
			adapter.clearConnections();
			for (const row of config.accounts) health.forget(row.apiKeyEnv);
			checkedRefs.clear();
			accountManager.credentialChanged();
		}
		if (!config.enabled) syncAdapter(false);
		for (const ref of checkedRefs) if (!refs.includes(ref)) checkedRefs.delete(ref);
		const pending = refs.filter((ref) => !checkedRefs.has(ref) || health.credentialState(ref) === "unknown");
		if (!credentials) {
			const before = routability(config);
			for (const ref of pending) {
				health.publish(ref, health.version(ref), probeEnvironment(ctx, ref));
				checkedRefs.add(ref);
			}
			if (pending.length && routability(config) !== before) accountManager.credentialChanged();
			syncAdapter(config.enabled && refs.some((ref) => health.credentialState(ref) === "configured"));
			if (pending.length) ctx.emit("opencode-go/account-health-updated");
			return;
		}
		let remaining = pending.length;
		let failed = false;
		let usable = refs.some((ref) => !pending.includes(ref) && health.credentialState(ref) === "configured");
		if (usable || remaining === 0) syncAdapter(config.enabled && usable);
		for (const ref of pending) {
			const version = health.version(ref);
			probeCredential(credentials, ref).then((result) => {
				if (check !== routeCheck) return;
				const sameVersion = health.isCurrent(ref, version);
				if (sameVersion) {
					const live = current();
					const before = routability(live);
					health.publish(ref, version, result);
					checkedRefs.add(ref);
					if (routability(live) !== before) accountManager.credentialChanged();
					ctx.emit("opencode-go/account-health-updated");
				}
				const state = health.credentialState(ref);
				if (state === "configured") usable = true;
				else if (!sameVersion && state === "unknown") failed = true;
				if (config.enabled && usable) syncAdapter(current().enabled);
			}).catch(() => {
				if (check !== routeCheck) return;
				failed = true;
				if (health.credentialState(ref) === "configured") usable = true;
				ctx.logger.error("llm-opencode-go: credential check failed; keeping the previous route state");
			}).finally(() => {
				remaining--;
				if (remaining === 0 && check === routeCheck && !usable && !failed) syncAdapter(false);
			});
		}
	};
	syncRoute();
	ctx.effect(() => () => {
		routeCheck++;
		registration?.();
		registration = void 0;
		return adapter.dispose();
	});
	ctx.on("loader/volatile-update", syncRoute);
	ctx.on("internal/service", (name) => {
		if (name === "credentials" && ctx.get("credentials") !== credentialProvider) syncRoute();
	});
	ctx.inject(["credentials"], (credentialsCtx) => {
		credentialsCtx.on("credentials/reference-updated", (ref) => {
			const config = current();
			if (accountsOf(config).some((account) => account.apiKeyEnv === ref)) {
				adapter.closeAccount(ref);
				const enabled = enabledAccounts(config).some((account) => account.apiKeyEnv === ref);
				if (enabled) health.invalidate(ref);
				else health.forget(ref);
				checkedRefs.delete(ref);
				accountManager.credentialChanged();
				syncRoute();
				if (!enabled) ctx.emit("opencode-go/account-health-updated");
			}
		});
	});
	return refreshPickers;
}
// src/index.ts
const name = PLUGIN_NAME;
const inject = ["llm"];
const NS = SETTINGS_NAMESPACE;
function apply(ctx, raw) {
	const config = raw && typeof raw.enabled === "object" ? raw : Config(raw);
	const current = () => readConfig(config);
	validateGoConfig(current());
	const resolveApiKey = (cfg) => resolveGoApiKey(ctx, cfg);
	registerGoRemotes(ctx);
	const affinity = new SessionAffinity();
	ctx.effect(() => () => affinity.flush());
	const accountManager = new GoAccountManager(current, ctx.logger, new GoAccountHealth(), (id) => adapter.drainSession(id), affinity);
	ctx.on("api-session/removed", (sessionId) => {
		accountManager.removeSession(String(sessionId));
		adapter.closeSession(String(sessionId));
	});
	ctx.plugin(GoAccountsService, { manager: accountManager });
	ctx.inject(["settings", "credentials"], (ready) => {
		ready.effect(() => accountManager.connect(ready.settings, ready.credentials));
		ready.on("settings/document-updated", (ns) => {
			if (ns === "opencode-go") accountManager.settingsChanged();
		});
	});
	const transport = new ProxyTransport();
	ctx.effect(() => () => transport.dispose());
	const accountServiceOptions = {
		baseURL: () => current().baseURL,
		proxyURL: () => current().proxyURL,
		transport,
		resolveApiKey: (ref) => {
			const cfg = current();
			return resolveApiKey(ref === void 0 ? cfg : {
				...cfg,
				apiKeyEnv: ref
			});
		},
		accountRefs: () => accountsOf(current()).map((account) => account.apiKeyEnv)
	};
	ctx.plugin(GoUsageService, {
		...accountServiceOptions,
		activeRef: () => previewRefOf(current()),
		onUsage: (ref, key, gateway, usage) => {
			if (gateway === accountGateway(current()) && accountManager.health.hasKey(ref, key)) accountManager.health.load.update(ref, usage);
		},
		lastSwitch: () => accountManager.lastSwitch()
	});
	installDshGoConsole(ctx, {
		current,
		accountManager
	});
	installDshGoUsage(ctx, {
		current,
		accountManager
	});
	const logger = {
		fallback: ({ url, error }) => {
			ctx.logger.warn(`llm-opencode-go: could not refresh ${url}; using last-known model data (${String(error)})`);
		},
		omitted: (ids) => {
			ctx.logger.warn(`llm-opencode-go: gateway models with unusable declarations: ${ids.join(", ")}`);
		}
	};
	const catalogs = new GoCatalogManager({
		transport,
		onFallback: logger.fallback,
		onOmitted: logger.omitted,
		onWarning: (warning) => {
			ctx.logger.warn(`llm-opencode-go: ${warning}`);
		},
		onRefresh: () => refreshPickers(),
		onPricesReady: () => ctx.emit("opencode-go/prices-ready")
	});
	const adapter = new OpencodeGoAdapter({
		transport,
		config: current,
		resolveApiKey,
		accountRouter: createGoAccountRouter(accountManager),
		catalog: (config) => catalogs.forConfig(config),
		imageAccess: {
			resolveAttachments: () => ctx.get("attachments"),
			resolveImageAccess: (attachments, ref) => resolveImageAttachmentAccess(attachments, (hostPath) => ctx.get("fs")?.processPathFromHostPath(hostPath), ref)
		},
		onTiming: process.env.DSH_GO_TIMING === "1" ? (record) => ctx.logger.info("llm-opencode-go timing " + record) : void 0,
		onReplayDegrade: (reason) => {
			ctx.logger.warn(`llm-opencode-go: unusable replay state on assistant history; sending provider-neutral content (${reason})`);
		},
		onBadgeStale: () => refreshPickers()
	});
	ctx.on("session/event", (session, event) => {
		if (String(event.type) === "compaction/end") adapter.clearImageLimits(session.id);
	});
	const refreshPickers = installRouteSync(ctx, {
		current,
		adapter,
		accountManager,
		catalogs
	});
	ctx.plugin(GoModelsService, {
		catalog: () => catalogs.forConfig(current()),
		config: current,
		onRefresh: refreshPickers
	});
	ctx.plugin(GoAnalyticsService, accountServiceOptions);
	const priceOf = (modelId) => {
		const snapshot = catalogs.forConfig(current()).peek();
		const model = snapshot?.models.get(modelId);
		if (snapshot === void 0 || model === void 0) return void 0;
		const entry = catalogGoModel(snapshot, model);
		return entry.price === void 0 ? void 0 : {
			price: entry.price,
			...entry.pricingMultipliers === void 0 ? {} : { multipliers: entry.pricingMultipliers }
		};
	};
	ctx.plugin(GoSessionUsageService, {
		sessions: () => ctx.get("sessions"),
		sessionPersistence: () => ctx.get("sessionPersistence"),
		priceOf
	});
	installHostSettings(ctx);
}
export { Config, DEFAULT_BASE_URL, DISPLAY_NAME, NS, PROVIDER_ID, PlainConfig, apply, assertBaseURL, assertProxyURL, inject, name };

//# sourceMappingURL=index.js.map