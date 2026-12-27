window.__ModuleLoader__.load({
	id: "dsh-opencode-go",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_dom = require("react-dom");
		let react_jsx_runtime = require("react/jsx-runtime");
		let _deepseek_ai_dsh_client_ui_primitives_client = require("@deepseek-ai/dsh-client-ui-primitives/client");
		let _deepseek_ai_dsh_client_store = require("@deepseek-ai/dsh-client-store");
		// src/client/plugin-styles.ts
		const PLUGIN_NAME = "dsh-opencode-go";
		const INSTANCE_ID = Math.random().toString(36).slice(2, 10);
		const registeredStyles = /* @__PURE__ */ new Map();
		const mountedOwners = /* @__PURE__ */ new Set();
		let ownerSequence = 0;
		function escapeAttr(value) {
			return value.replace(/["\\]/g, "\\$&");
		}
		function upsertStyle(id, cssText, owner) {
			if (typeof document === "undefined" || document.head === null) return null;
			const selector = `style[data-plugin-css="${escapeAttr(id)}"]`;
			let style = document.querySelector(selector);
			if (style === null) {
				style = document.createElement("style");
				style.dataset.plugin = PLUGIN_NAME;
				style.dataset.pluginCss = id;
				style.textContent = cssText;
				document.head.appendChild(style);
			} else {
				if (style.dataset.plugin !== PLUGIN_NAME) style.dataset.plugin = PLUGIN_NAME;
				if (style.textContent !== cssText) style.textContent = cssText;
				if (!document.head.contains(style)) document.head.appendChild(style);
			}
			if (owner !== void 0) style.dataset.pluginOwner = owner;
			return style;
		}
		function registerPluginStyle(id, cssText) {
			registeredStyles.set(id, cssText);
			upsertStyle(id, cssText, mountedOwners.size > 0 ? [...mountedOwners].at(-1) : void 0);
		}
		function mountPluginStyles() {
			const owner = `${INSTANCE_ID}-${++ownerSequence}`;
			mountedOwners.add(owner);
			for (const [id, cssText] of registeredStyles) upsertStyle(id, cssText, owner);
			if (typeof document !== "undefined" && document.head !== null) for (const node of Array.from(document.querySelectorAll(`style[data-plugin="${PLUGIN_NAME}"]`))) {
				const cssId = node.dataset.pluginCss;
				if (cssId?.endsWith(".module.css") && !registeredStyles.has(cssId)) node.remove();
			}
			let disposed = false;
			return () => {
				if (disposed) return;
				disposed = true;
				mountedOwners.delete(owner);
				if (mountedOwners.size > 0) {
					const activeOwner = [...mountedOwners].at(-1);
					for (const [id, cssText] of registeredStyles) upsertStyle(id, cssText, activeOwner);
					return;
				}
				if (typeof document === "undefined") return;
				for (const id of registeredStyles.keys()) {
					const style = document.querySelector(`style[data-plugin-css="${escapeAttr(id)}"]`);
					if (style !== null && style.dataset.pluginOwner === owner) style.remove();
				}
			};
		}
		// src/client/usage/ComposerUsage.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/usage/ComposerUsage.module.css", "._6R2BYW_root{min-width:0;font-family:var(--go-font);color:var(--go-text);display:inline-flex;position:relative}._6R2BYW_trigger{box-sizing:border-box;border-radius:var(--go-radius-control);min-width:0;max-width:100%;min-height:24px;color:var(--go-muted);font:inherit;font-size:var(--go-fs-xs);white-space:nowrap;cursor:pointer;background:0 0;border:0;align-items:center;gap:5px;padding:1px 7px;line-height:20px;transition:background .12s,color .12s;display:inline-flex}._6R2BYW_trigger:hover,._6R2BYW_trigger[aria-expanded=true]{background:var(--go-surface-2);color:var(--go-text)}._6R2BYW_trigger:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}._6R2BYW_trigger[data-stale],._6R2BYW_trigger[data-incomplete] ._6R2BYW_cost{color:var(--go-warning)}._6R2BYW_logo{color:var(--go-muted);flex:none;transition:color .12s}._6R2BYW_trigger:hover ._6R2BYW_logo,._6R2BYW_trigger[aria-expanded=true] ._6R2BYW_logo,._6R2BYW_panelBrand ._6R2BYW_logo{color:var(--go-accent)}._6R2BYW_label{color:var(--go-muted);flex:none}._6R2BYW_value{text-overflow:ellipsis;min-width:0;max-width:10em;color:var(--go-text);font-family:var(--go-number-font);font-variant-numeric:tabular-nums;letter-spacing:-.01em;flex:none;font-weight:600;overflow:hidden}._6R2BYW_cost{color:var(--go-muted);font-family:var(--go-number-font);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;flex:none}._6R2BYW_miniBar{background:var(--go-track);border-radius:99px;flex:none;gap:1px;width:48px;height:6px;margin-left:2px;display:inline-flex;overflow:hidden}._6R2BYW_miniBar i{min-width:2px;height:100%;display:block}._6R2BYW_segMain{background:var(--go-accent)}._6R2BYW_segTeam{background:var(--go-quota-monthly)}._6R2BYW_segSubagent{background:var(--go-success)}._6R2BYW_panel{z-index:1200;box-sizing:border-box;border:1px solid var(--go-border-elevated);border-radius:var(--go-radius-popover);background:var(--go-surface);min-height:0;color:var(--go-text);box-shadow:var(--go-shadow);font-family:var(--go-font);font-size:var(--go-fs-xs);-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto;flex-direction:column;line-height:1.45;animation:.14s ease-out both _6R2BYW_panelIn;display:flex;position:fixed;overflow:hidden}@keyframes _6R2BYW_panelIn{0%{opacity:0;transform:translateY(4px)scale(.985)}}._6R2BYW_panel:focus{outline:none}._6R2BYW_panelHead{flex:none;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px 8px;display:flex}._6R2BYW_panelBrand{min-width:0;color:var(--go-text);align-items:center;gap:6px;display:inline-flex}._6R2BYW_panelBrand strong{text-overflow:ellipsis;white-space:nowrap;font-family:var(--go-display-font);font-size:var(--go-fs-sm);font-weight:var(--go-display-weight);letter-spacing:var(--go-display-tracking);overflow:hidden}._6R2BYW_panelHeadRight{align-items:center;gap:4px;min-width:0;display:inline-flex}._6R2BYW_accountChip{text-overflow:ellipsis;white-space:nowrap;border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-small);background:var(--go-surface-sunken);min-width:0;max-width:110px;color:var(--go-muted);font-size:var(--go-fs-2xs);padding:1px 6px;overflow:hidden}._6R2BYW_iconButton{border-radius:var(--go-radius-small);width:24px;height:24px;color:var(--go-muted);cursor:pointer;background:0 0;border:0;flex:none;place-items:center;padding:0;transition:background .12s,color .12s;display:grid}._6R2BYW_iconButton:hover:not(:disabled){background:var(--go-surface-2);color:var(--go-text)}._6R2BYW_iconButton:disabled{opacity:.45;cursor:default}._6R2BYW_iconButton:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}._6R2BYW_refreshIcon{width:13px;height:13px}._6R2BYW_tabs{border:1px solid var(--go-border);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);flex:none;gap:2px;margin:0 12px;padding:3px;display:flex}._6R2BYW_tabs button{border-radius:calc(var(--go-radius-control) - 3px);min-height:27px;color:var(--go-muted);font:inherit;font-size:var(--go-fs-xs);cursor:pointer;background:0 0;border:1px solid #0000;flex:1;padding:0 8px;transition:background .12s,color .12s,border-color .12s}._6R2BYW_tabs button:hover:not([aria-selected=true]){color:var(--go-text)}._6R2BYW_tabs button[aria-selected=true]{color:var(--go-text);background:var(--go-surface-3);border-color:var(--go-border-elevated);box-shadow:var(--go-tile-shadow);font-weight:600}._6R2BYW_tabs button small{color:var(--go-muted);font-size:var(--go-fs-2xs);font-weight:400}._6R2BYW_tabs button:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}._6R2BYW_breadcrumb{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-small);background:var(--go-surface-sunken);min-width:0;font-size:var(--go-fs-2xs);color:var(--go-muted);flex-wrap:wrap;flex:none;align-items:center;gap:3px;margin:0 0 8px;padding:4px 6px;display:flex}._6R2BYW_crumbItem{align-items:center;gap:3px;min-width:0;display:inline-flex}._6R2BYW_crumbButton{border-radius:var(--go-radius-small);max-width:110px;color:var(--go-accent);font:inherit;font-size:var(--go-fs-2xs);cursor:pointer;white-space:nowrap;text-overflow:ellipsis;background:0 0;border:0;align-items:center;gap:2px;padding:1px 4px;display:inline-flex;overflow:hidden}._6R2BYW_crumbButton:hover{background:var(--go-surface-2)}._6R2BYW_crumbButton:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}._6R2BYW_crumbIcon{flex:none;width:11px;height:11px}._6R2BYW_crumbSep{color:var(--go-muted-soft);flex:none}._6R2BYW_crumbCurrent{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--go-text);font-weight:600;overflow:hidden}._6R2BYW_panelBody{overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--go-border-strong) transparent;flex-direction:column;flex:auto;min-height:0;padding:10px 12px;display:flex;overflow-y:auto}._6R2BYW_heroCard{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);flex:none;justify-content:space-between;align-items:flex-end;gap:10px;min-width:0;padding:9px 11px;display:flex}._6R2BYW_heroLeft{flex-direction:column;gap:2px;min-width:0;display:flex}._6R2BYW_heroLabel{color:var(--go-muted);font-size:var(--go-fs-2xs);align-items:center;gap:5px;display:inline-flex}._6R2BYW_heroLabel small{color:var(--go-muted)}._6R2BYW_scopeDot{background:var(--go-accent);border-radius:50%;flex:none;width:6px;height:6px}._6R2BYW_scopeToday{background:var(--go-success)}._6R2BYW_heroValue{font-family:var(--go-number-font);font-size:var(--go-fs-xl);letter-spacing:-.04em;font-variant-numeric:tabular-nums;color:var(--go-text);font-weight:650;line-height:1.1}._6R2BYW_heroValue small{color:var(--go-muted);font-size:var(--go-fs-2xs);letter-spacing:0;margin-left:3px;font-weight:400}._6R2BYW_heroRight{flex-direction:column;align-items:flex-end;gap:2px;min-width:0;max-width:54%;display:flex}._6R2BYW_costPill{border:1px solid var(--go-border);border-radius:var(--go-radius-small);background:var(--go-surface);color:var(--go-text);font-family:var(--go-number-font);font-size:var(--go-fs-sm);font-variant-numeric:tabular-nums;box-shadow:var(--go-card-shadow);padding:2px 7px;font-weight:600}._6R2BYW_costPill[data-incomplete]{color:var(--go-warning)}._6R2BYW_costSub{text-overflow:ellipsis;white-space:nowrap;max-width:100%;color:var(--go-muted-soft);font-size:var(--go-fs-2xs);overflow:hidden}._6R2BYW_peakSub{text-align:right;max-width:100%;color:var(--go-warning);line-height:1.3;font-size:var(--go-fs-2xs);font-family:var(--go-number-font);font-variant-numeric:tabular-nums}._6R2BYW_shareBlock{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);flex-direction:column;flex:none;gap:6px;margin-top:8px;padding:7px 9px;display:flex}._6R2BYW_shareHead{color:var(--go-muted);font-size:var(--go-fs-2xs);justify-content:space-between;align-items:baseline;gap:6px;font-weight:500;display:flex}._6R2BYW_shareHead small{color:var(--go-muted-soft);font-weight:400}._6R2BYW_shareBar{background:var(--go-track);border-radius:99px;gap:2px;width:100%;height:7px;display:flex;overflow:hidden}._6R2BYW_shareBar i{border-radius:2px;min-width:3px;height:100%;display:block}._6R2BYW_shareLegend{flex-direction:column;gap:3px;display:flex}._6R2BYW_shareRow{min-width:0;font-size:var(--go-fs-2xs);justify-content:space-between;align-items:center;gap:8px;display:flex}._6R2BYW_shareKey{min-width:0;color:var(--go-muted);align-items:center;gap:5px;display:inline-flex}._6R2BYW_shareKey span{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}._6R2BYW_shareKey small{color:var(--go-muted-soft)}._6R2BYW_shareDot{border-radius:50%;flex:none;width:7px;height:7px}._6R2BYW_shareVal{text-align:right;color:var(--go-text);font-family:var(--go-number-font);font-variant-numeric:tabular-nums;flex:none;justify-content:flex-end;align-items:baseline;gap:6px;display:inline-flex}._6R2BYW_shareVal small{text-align:right;min-width:48px;color:var(--go-muted);font-size:var(--go-fs-2xs)}._6R2BYW_compactionRow{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);font-size:var(--go-fs-2xs);flex:none;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;padding:6px 9px;display:flex}._6R2BYW_compactionLeft{min-width:0;color:var(--go-muted);align-items:center;gap:5px;display:inline-flex}._6R2BYW_compactionLeft strong{color:var(--go-text);white-space:nowrap;font-weight:500}._6R2BYW_compactionCount{border-radius:var(--go-radius-small);background:var(--go-surface-2);color:var(--go-muted);font-family:var(--go-number-font);font-variant-numeric:tabular-nums;padding:0 4px}._6R2BYW_compactionTag{text-overflow:ellipsis;white-space:nowrap;color:var(--go-muted-soft);overflow:hidden}._6R2BYW_compactionRight{text-align:right;color:var(--go-text);font-family:var(--go-number-font);font-variant-numeric:tabular-nums;flex:none;justify-content:flex-end;align-items:baseline;gap:6px;display:inline-flex}._6R2BYW_compactionRight small{text-align:right;min-width:48px;color:var(--go-muted);font-size:var(--go-fs-2xs)}._6R2BYW_branchSection{flex-direction:column;flex:none;gap:4px;margin-top:8px;display:flex}._6R2BYW_sectionHead{color:var(--go-muted);font-size:var(--go-fs-2xs);justify-content:space-between;align-items:center;gap:6px;padding:0 2px;font-weight:600;display:flex}._6R2BYW_sectionHead small{color:var(--go-muted-soft);font-weight:400}._6R2BYW_branchList{flex-direction:column;gap:3px;display:flex}._6R2BYW_branchRow{box-sizing:border-box;border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-small);background:var(--go-surface-sunken);width:100%;min-width:0;color:var(--go-text);font:inherit;font-size:var(--go-fs-2xs);text-align:left;justify-content:space-between;align-items:center;gap:8px;padding:5px 8px;display:flex}button._6R2BYW_branchRow{cursor:pointer;transition:background .12s,border-color .12s}button._6R2BYW_branchRow:hover:not(:disabled){background:var(--go-surface-2);border-color:var(--go-border)}button._6R2BYW_branchRow:disabled{opacity:.65;cursor:default}button._6R2BYW_branchRow:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}._6R2BYW_branchRow[data-unavailable]{border-color:color-mix(in srgb, var(--go-warning) 45%, var(--go-border-subtle));color:var(--go-muted)}._6R2BYW_branchMain{flex-direction:column;flex:auto;gap:2px;min-width:0;display:flex}._6R2BYW_branchNameLine{align-items:center;gap:4px;min-width:0;display:flex}._6R2BYW_branchName{text-overflow:ellipsis;white-space:nowrap;min-width:0;font-weight:500;overflow:hidden}._6R2BYW_branchBadges{flex-wrap:wrap;align-items:center;gap:3px;display:flex}._6R2BYW_badge{border-radius:var(--go-radius-small);background:var(--go-surface-2);color:var(--go-muted);font-size:var(--go-fs-2xs);white-space:nowrap;align-items:center;padding:0 4px;line-height:1.35;display:inline-flex}._6R2BYW_badgeAccent{background:var(--go-accent-soft);color:var(--go-accent)}._6R2BYW_badgeWarn{background:color-mix(in srgb, var(--go-warning) 16%, transparent);color:var(--go-warning)}._6R2BYW_badgeSuccess{background:color-mix(in srgb, var(--go-success) 16%, transparent);color:var(--go-success)}._6R2BYW_branchMeta{font-family:var(--go-number-font);font-variant-numeric:tabular-nums;flex:none;align-items:center;gap:4px;display:inline-flex}._6R2BYW_branchNumbers{flex-direction:column;align-items:flex-end;line-height:1.25;display:flex}._6R2BYW_branchNumbers strong{color:var(--go-text);font-weight:600}._6R2BYW_branchNumbers small{color:var(--go-muted);font-size:var(--go-fs-2xs)}._6R2BYW_branchNumbers small[data-incomplete]{color:var(--go-warning)}._6R2BYW_branchChevron{width:12px;height:12px;color:var(--go-muted);flex:none}._6R2BYW_branchMore{border-radius:var(--go-radius-small);color:var(--go-accent);font:inherit;font-size:var(--go-fs-2xs);cursor:pointer;background:0 0;border:0;align-self:flex-start;padding:2px 6px}._6R2BYW_branchMore:hover{background:var(--go-surface-2)}._6R2BYW_branchMore:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}._6R2BYW_branchTruncated{color:var(--go-muted-soft);font-size:var(--go-fs-2xs);margin:2px 2px 0}._6R2BYW_gapBox{border:1px solid color-mix(in srgb, var(--go-warning) 45%, var(--go-border-subtle));border-radius:var(--go-radius-control);background:color-mix(in srgb, var(--go-warning) 8%, var(--go-surface-sunken));color:var(--go-warning);font-size:var(--go-fs-2xs);flex-direction:column;flex:none;gap:3px;margin-top:8px;padding:6px 9px;display:flex}._6R2BYW_gapTitle{font-weight:600}._6R2BYW_gapList{color:var(--go-text);flex-direction:column;gap:1px;margin:0;padding-left:14px;display:flex}._6R2BYW_mainDetails{flex:none;margin-top:8px}._6R2BYW_mainSummary{color:var(--go-muted);font-size:var(--go-fs-2xs);cursor:pointer;user-select:none;padding:4px 2px;list-style-position:inside}._6R2BYW_mainSummary:hover{color:var(--go-text)}._6R2BYW_mainSummary:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}._6R2BYW_metricGrid{flex:none;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px;display:grid}._6R2BYW_metricGrid>span{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-small);background:var(--go-surface-sunken);flex-direction:column;gap:2px;min-width:0;padding:6px 8px;display:flex}._6R2BYW_metricGrid small{text-overflow:ellipsis;white-space:nowrap;color:var(--go-muted);font-size:var(--go-fs-2xs);overflow:hidden}._6R2BYW_metricGrid strong{text-overflow:ellipsis;white-space:nowrap;color:var(--go-text);font-family:var(--go-number-font);font-size:var(--go-fs-sm);font-variant-numeric:tabular-nums;font-weight:600;overflow:hidden}._6R2BYW_infoRows{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);flex:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 14px;margin-top:8px;padding:4px 9px;display:grid}._6R2BYW_infoRows>span{border-bottom:1px solid var(--go-border-subtle);justify-content:space-between;align-items:baseline;gap:6px;min-width:0;min-height:23px;padding:2px 0;display:flex}._6R2BYW_infoRows>span:last-child:nth-child(odd){grid-column:1/-1}._6R2BYW_infoRows>span:last-child,._6R2BYW_infoRows>span:nth-last-child(2):nth-child(odd){border-bottom:0}._6R2BYW_infoRows small{text-overflow:ellipsis;white-space:nowrap;color:var(--go-muted);font-size:var(--go-fs-2xs);overflow:hidden}._6R2BYW_infoRows strong{color:var(--go-text);font-family:var(--go-number-font);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;white-space:nowrap;flex:none;font-weight:500}._6R2BYW_turnBlock{flex-direction:column;flex:auto;gap:5px;min-height:76px;margin-top:9px;display:flex}._6R2BYW_turnHead{color:var(--go-muted);font-size:var(--go-fs-2xs);flex:none;justify-content:space-between;align-items:baseline;gap:8px;display:flex}._6R2BYW_turnReadout{color:var(--go-text);font-family:var(--go-number-font);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;font-weight:500}._6R2BYW_spark,._6R2BYW_todayBars{border-bottom:1px solid var(--go-border-subtle);flex:auto;align-items:flex-end;gap:3px;min-height:40px;padding-top:2px;display:flex}._6R2BYW_barButton{cursor:pointer;background:0 0;border:0;border-radius:3px;flex:1;justify-content:center;align-items:flex-end;min-width:0;height:100%;padding:0 0 2px;display:flex}._6R2BYW_barButton:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:-1px}._6R2BYW_barButton i{background:var(--go-accent);width:100%;min-height:0;opacity:var(--go-chart-bar-opacity,.88);border-radius:2px 2px 0 0;transition:opacity .12s;display:block}._6R2BYW_todayBars ._6R2BYW_barButton i{background:var(--go-success)}._6R2BYW_barButton:not([data-latest]):not([data-active]) i{opacity:calc(var(--go-chart-bar-opacity,.88) * .82)}._6R2BYW_barButton:hover i,._6R2BYW_barButton[data-active] i{opacity:1}._6R2BYW_zeroDot{background:var(--go-border-strong);opacity:.6;border-radius:99px;width:4px;height:4px;transition:transform .12s,background .12s,opacity .12s;display:block}._6R2BYW_barButton:hover ._6R2BYW_zeroDot,._6R2BYW_barButton[data-active] ._6R2BYW_zeroDot{background:var(--go-accent);opacity:1;transform:scale(1.25)}._6R2BYW_todayBars ._6R2BYW_barButton:hover ._6R2BYW_zeroDot,._6R2BYW_todayBars ._6R2BYW_barButton[data-active] ._6R2BYW_zeroDot{background:var(--go-success)}._6R2BYW_chartAxis{color:var(--go-muted-soft);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;flex:none;justify-content:space-between;gap:8px;display:flex}._6R2BYW_note{color:var(--go-muted-soft);font-size:var(--go-fs-2xs);flex:none;margin:auto 0 0;padding-top:8px;line-height:1.45}._6R2BYW_empty{min-height:0;color:var(--go-muted);text-align:center;flex-direction:column;flex:auto;justify-content:center;align-items:center;gap:6px;padding:12px 8px;display:flex}._6R2BYW_emptyIcon{width:20px;height:20px;color:var(--go-muted);opacity:.7}._6R2BYW_empty p{color:var(--go-text);font-size:var(--go-fs-xs);margin:0}._6R2BYW_empty small{color:var(--go-muted);font-size:var(--go-fs-2xs)}._6R2BYW_error{min-height:0;color:var(--go-warning);font-size:var(--go-fs-xs);flex:auto;justify-content:center;align-items:center;gap:10px;display:flex}._6R2BYW_error button{border:1px solid var(--go-border);border-radius:var(--go-radius-small);color:var(--go-accent);font:inherit;font-size:var(--go-fs-2xs);cursor:pointer;background:0 0;flex:none;padding:3px 8px}._6R2BYW_error button:hover{background:var(--go-surface-2)}._6R2BYW_spinner{border:2px solid var(--go-track);border-top-color:var(--go-accent);border-radius:50%;width:16px;height:16px;animation:.8s linear infinite _6R2BYW_spin}@keyframes _6R2BYW_spin{to{transform:rotate(360deg)}}._6R2BYW_panelFoot{border-top:1px solid var(--go-border-subtle);background:var(--go-surface-sunken);flex:none;justify-content:space-between;align-items:center;gap:10px;min-height:34px;padding:5px 12px 7px;display:flex}._6R2BYW_panelFoot>small{text-overflow:ellipsis;white-space:nowrap;color:var(--go-muted-soft);font-size:var(--go-fs-2xs);text-align:right;overflow:hidden}._6R2BYW_details{min-width:0;color:var(--go-muted);font:inherit;font-size:var(--go-fs-2xs);cursor:pointer;background:0 0;border:0;align-items:center;gap:5px;padding:2px 0;transition:color .12s;display:inline-flex}._6R2BYW_details span{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}._6R2BYW_detailsIcon{width:13px;height:13px;color:var(--go-accent)}._6R2BYW_detailsChevron{width:12px;height:12px;color:var(--go-muted)}._6R2BYW_details:hover{color:var(--go-text)}._6R2BYW_details:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}@media (prefers-reduced-motion:reduce){._6R2BYW_panel,._6R2BYW_spinner{animation:none}._6R2BYW_trigger,._6R2BYW_logo,._6R2BYW_iconButton,._6R2BYW_tabs button,._6R2BYW_crumbButton,button._6R2BYW_branchRow,._6R2BYW_barButton i,._6R2BYW_zeroDot,._6R2BYW_details{transition:none}}@media (forced-colors:active){._6R2BYW_barButton i,._6R2BYW_miniBar i,._6R2BYW_shareBar i{forced-color-adjust:none}}div:has(>[data-composer-dock] ._6R2BYW_root){box-sizing:border-box;width:100%;container:_6R2BYW_go-composer-root/inline-size}div:has(>[data-composer-dock] ._6R2BYW_root) ._6R2BYW_value{flex:0 auto}div:has(>[data-composer-dock] ._6R2BYW_root) ._6R2BYW_trigger{overflow:hidden}@container _6R2BYW_go-composer-root (width<=820px){._6R2BYW_miniBar{display:none}}@container _6R2BYW_go-composer-root (width<=760px){._6R2BYW_label{display:none}}@container _6R2BYW_go-composer-root (width<=699px){._6R2BYW_root{display:none}}");
		var ComposerUsage_module_css_default = {
			"accountChip": "_6R2BYW_accountChip",
			"badge": "_6R2BYW_badge",
			"badgeAccent": "_6R2BYW_badgeAccent",
			"badgeSuccess": "_6R2BYW_badgeSuccess",
			"badgeWarn": "_6R2BYW_badgeWarn",
			"barButton": "_6R2BYW_barButton",
			"branchBadges": "_6R2BYW_branchBadges",
			"branchChevron": "_6R2BYW_branchChevron",
			"branchList": "_6R2BYW_branchList",
			"branchMain": "_6R2BYW_branchMain",
			"branchMeta": "_6R2BYW_branchMeta",
			"branchMore": "_6R2BYW_branchMore",
			"branchName": "_6R2BYW_branchName",
			"branchNameLine": "_6R2BYW_branchNameLine",
			"branchNumbers": "_6R2BYW_branchNumbers",
			"branchRow": "_6R2BYW_branchRow",
			"branchSection": "_6R2BYW_branchSection",
			"branchTruncated": "_6R2BYW_branchTruncated",
			"breadcrumb": "_6R2BYW_breadcrumb",
			"chartAxis": "_6R2BYW_chartAxis",
			"compactionCount": "_6R2BYW_compactionCount",
			"compactionLeft": "_6R2BYW_compactionLeft",
			"compactionRight": "_6R2BYW_compactionRight",
			"compactionRow": "_6R2BYW_compactionRow",
			"compactionTag": "_6R2BYW_compactionTag",
			"cost": "_6R2BYW_cost",
			"costPill": "_6R2BYW_costPill",
			"costSub": "_6R2BYW_costSub",
			"crumbButton": "_6R2BYW_crumbButton",
			"crumbCurrent": "_6R2BYW_crumbCurrent",
			"crumbIcon": "_6R2BYW_crumbIcon",
			"crumbItem": "_6R2BYW_crumbItem",
			"crumbSep": "_6R2BYW_crumbSep",
			"details": "_6R2BYW_details",
			"detailsChevron": "_6R2BYW_detailsChevron",
			"detailsIcon": "_6R2BYW_detailsIcon",
			"empty": "_6R2BYW_empty",
			"emptyIcon": "_6R2BYW_emptyIcon",
			"error": "_6R2BYW_error",
			"gapBox": "_6R2BYW_gapBox",
			"gapList": "_6R2BYW_gapList",
			"gapTitle": "_6R2BYW_gapTitle",
			"go-composer-root": "_6R2BYW_go-composer-root",
			"heroCard": "_6R2BYW_heroCard",
			"heroLabel": "_6R2BYW_heroLabel",
			"heroLeft": "_6R2BYW_heroLeft",
			"heroRight": "_6R2BYW_heroRight",
			"heroValue": "_6R2BYW_heroValue",
			"iconButton": "_6R2BYW_iconButton",
			"infoRows": "_6R2BYW_infoRows",
			"label": "_6R2BYW_label",
			"logo": "_6R2BYW_logo",
			"mainDetails": "_6R2BYW_mainDetails",
			"mainSummary": "_6R2BYW_mainSummary",
			"metricGrid": "_6R2BYW_metricGrid",
			"miniBar": "_6R2BYW_miniBar",
			"note": "_6R2BYW_note",
			"panel": "_6R2BYW_panel",
			"panelBody": "_6R2BYW_panelBody",
			"panelBrand": "_6R2BYW_panelBrand",
			"panelFoot": "_6R2BYW_panelFoot",
			"panelHead": "_6R2BYW_panelHead",
			"panelHeadRight": "_6R2BYW_panelHeadRight",
			"panelIn": "_6R2BYW_panelIn",
			"peakSub": "_6R2BYW_peakSub",
			"refreshIcon": "_6R2BYW_refreshIcon",
			"root": "_6R2BYW_root",
			"scopeDot": "_6R2BYW_scopeDot",
			"scopeToday": "_6R2BYW_scopeToday",
			"sectionHead": "_6R2BYW_sectionHead",
			"segMain": "_6R2BYW_segMain",
			"segSubagent": "_6R2BYW_segSubagent",
			"segTeam": "_6R2BYW_segTeam",
			"shareBar": "_6R2BYW_shareBar",
			"shareBlock": "_6R2BYW_shareBlock",
			"shareDot": "_6R2BYW_shareDot",
			"shareHead": "_6R2BYW_shareHead",
			"shareKey": "_6R2BYW_shareKey",
			"shareLegend": "_6R2BYW_shareLegend",
			"shareRow": "_6R2BYW_shareRow",
			"shareVal": "_6R2BYW_shareVal",
			"spark": "_6R2BYW_spark",
			"spin": "_6R2BYW_spin",
			"spinner": "_6R2BYW_spinner",
			"tabs": "_6R2BYW_tabs",
			"todayBars": "_6R2BYW_todayBars",
			"trigger": "_6R2BYW_trigger",
			"turnBlock": "_6R2BYW_turnBlock",
			"turnHead": "_6R2BYW_turnHead",
			"turnReadout": "_6R2BYW_turnReadout",
			"value": "_6R2BYW_value",
			"zeroDot": "_6R2BYW_zeroDot"
		};
		// src/shared/pricing.ts
		function validReleaseDate(value) {
			return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
		}
		function object$1(value) {
			if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("invalid pricing object");
			return value;
		}
		function rate(value) {
			if (typeof value !== "number" || !Number.isFinite(value) || value < 0) throw new Error("invalid price");
			return value;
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
			const row = object$1(value);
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
				const values = object$1(raw);
				if (Object.keys(values).length === 0) throw new Error("empty pricing comparison");
				const valid = (v) => typeof v === "string" && (key === "utc_days" ? DAYS.includes(v) : key === "utc_hours" ? /^(?:[01]\d|2[0-3]):[0-5]\d$|^24:00$/.test(v) : validReleaseDate(v));
				for (const [op, arg] of Object.entries(values)) if (!OPERATORS.includes(op) || key === "utc_days" && !["in", "eq"].includes(op) || (op === "in" ? !Array.isArray(arg) || arg.length === 0 || !arg.every(valid) : !valid(arg))) throw new Error("invalid pricing comparison");
			}
			return row;
		}
		function parsePricingMultipliers(value) {
			if (!Array.isArray(value)) throw new Error("invalid multipliers");
			return value.map((item) => {
				const row = object$1(item);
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
		const ACCOUNT_REF_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
		const LEGAL_API_KEY = /^[\x21-\x7E]+$/;
		function isValidAccountApiKey(raw) {
			const value = raw.trim();
			return value.length > 0 && LEGAL_API_KEY.test(value);
		}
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
		const MIN_CUSTOM_CONTEXT_WINDOW = 8192;
		function ownEntry(record, key) {
			if (record === void 0 || !Object.hasOwn(record, key)) return void 0;
			return record[key];
		}
		function minCustomContextWindow(catalogContextWindow) {
			if (catalogContextWindow === void 0 || !Number.isSafeInteger(catalogContextWindow) || catalogContextWindow <= 0) return MIN_CUSTOM_CONTEXT_WINDOW;
			return Math.min(MIN_CUSTOM_CONTEXT_WINDOW, catalogContextWindow);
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
		const MAX_REPORT_BRANCHES = 64;
		const MAX_REPORT_GAPS = 32;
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
				if (!Array.isArray(row.branches) || row.branches.length > MAX_REPORT_BRANCHES) throw new Error("Invalid session usage branches");
				branches = row.branches.map(parseSessionUsageBranch);
			}
			let gaps;
			if (row.gaps !== void 0) {
				if (!Array.isArray(row.gaps) || row.gaps.length > MAX_REPORT_GAPS) throw new Error("Invalid session usage gaps");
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
		function object(value, field) {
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
			const row = object(value, "query");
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
			const row = object(value, "totals");
			const totals = {};
			for (const field of ANALYTICS_TOTAL_FIELDS) {
				if (typeof row[field] !== "string" || !/^(?:0|[1-9]\d*)$/.test(row[field])) throw new Error("Invalid analytics " + field);
				totals[field] = row[field];
			}
			return totals;
		}
		function parseAnalyticsReport(value) {
			const row = object(value, "report");
			const range = object(row.range, "range");
			const from = integer(range.from, "range.from"), to = integer(range.to, "range.to");
			if (from > to || row.timeZone !== "UTC" || !ANALYTICS_RANGES.includes(row.period) || !Array.isArray(row.byModel)) throw new Error("Invalid analytics report");
			if (row.byDay !== void 0 && (!Array.isArray(row.byDay) || row.byDay.length > 90)) throw new Error("Invalid analytics days");
			const byDay = row.byDay?.map((value) => {
				const day = object(value, "day");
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
					const model = object(value, "model");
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
		function resolveUsagePanelStyle(value) {
			return USAGE_PANEL_STYLES.find((style) => style === value) ?? "precision";
		}
		const USAGE_PILL_MONTHLY_BORDER_MODES = [
			"off",
			"always",
			"alert"
		];
		const DEFAULT_USAGE_PILL_MONTHLY_BORDER = "alert";
		function resolveUsagePillMonthlyBorder(value) {
			return typeof value === "string" && USAGE_PILL_MONTHLY_BORDER_MODES.includes(value) ? value : DEFAULT_USAGE_PILL_MONTHLY_BORDER;
		}
		const SIDEBAR_QUOTA_STYLES = [
			"segmented",
			"gauge",
			"compact"
		];
		const DEFAULT_SIDEBAR_QUOTA_STYLE = "segmented";
		function resolveSidebarQuotaStyle(value) {
			return SIDEBAR_QUOTA_STYLES.includes(String(value)) ? value : DEFAULT_SIDEBAR_QUOTA_STYLE;
		}
		const OPENCODE_GO_THEMES = ["native", "classic"];
		const DEFAULT_OPENCODE_GO_THEME = "native";
		const SETTINGS_NAMESPACE = "llm-opencode-go";
		const PROFILE_ENTRY_ID = "opencode-go";
		const RETRY_MODES = ["normal", "always"];
		const DEFAULT_RETRY_MODE = "normal";
		const DEFAULT_RETRY_INITIAL_DELAY_MS = 2e3;
		const DEFAULT_RETRY_MAX_DELAY_MS = 1e4;
		const STREAM_CLOSED_RETRY_CODE = "STREAM_CLOSED";
		const DEFAULT_RETRYABLE_CODES = [
			"EMPTY_RESPONSE",
			"INVALID_TOOL_ARGUMENTS",
			"RATE_LIMIT",
			"SERVER",
			STREAM_CLOSED_RETRY_CODE,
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
		function resolveGoRetryFields(policy) {
			const mode = policy?.mode === "always" ? "always" : DEFAULT_RETRY_MODE;
			const maxRetries = policy?.mode === "normal" && typeof policy.maxRetries === "number" ? policy.maxRetries : 10;
			const retryableCodes = policy?.mode === "normal" && Array.isArray(policy.retryableCodes) ? [...policy.retryableCodes] : [...DEFAULT_RETRYABLE_CODES];
			return {
				mode,
				maxRetries,
				...resolveGoBackoff(policy?.backoff),
				retryableCodes
			};
		}
		function mergeGoRetryPolicy(base, patch) {
			const resolved = resolveGoRetryFields(base);
			const mode = patch.mode ?? resolved.mode;
			const backoff = {
				initialDelayMs: resolved.initialDelayMs,
				maxDelayMs: patch.maxDelayMs ?? resolved.maxDelayMs,
				jitterRatio: resolved.jitterRatio
			};
			if (mode === "always") return {
				mode: "always",
				backoff
			};
			return {
				mode: "normal",
				maxRetries: patch.maxRetries ?? resolved.maxRetries,
				retryableCodes: patch.retryableCodes ? [...patch.retryableCodes] : resolved.retryableCodes,
				backoff
			};
		}
		// src/client/GoMark.tsx
		const GO_ROW_GEOMETRY = {
			viewBox: 24,
			strokeWidth: 2.05,
			path: "M12.15 4.25C6.45 3.45 2.5 6.8 2.5 11.85c0 4.92 3.3 7.95 8.02 7.95 1.17 0 2.3-.15 3.13-.55M10.52 14.25v5.55",
			stone: {
				cx: 10.65,
				cy: 12.3,
				r: 3.75
			},
			outline: {
				cx: 17.85,
				cy: 12.05,
				r: 3.73,
				strokeWidth: 1.95
			}
		};
		function GoRowIcon(owner) {
			const size = owner.size ?? 16;
			const glyph = GO_ROW_GEOMETRY;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 " + glyph.viewBox + " " + glyph.viewBox,
				width: size,
				height: size,
				className: owner.className,
				fill: "none",
				"aria-hidden": "true",
				style: { display: "block" },
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: glyph.path,
						stroke: "currentColor",
						strokeWidth: glyph.strokeWidth,
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: glyph.stone.cx,
						cy: glyph.stone.cy,
						r: glyph.stone.r,
						fill: "currentColor"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: glyph.outline.cx,
						cy: glyph.outline.cy,
						r: glyph.outline.r,
						stroke: "currentColor",
						strokeWidth: glyph.outline.strokeWidth
					})
				]
			});
		}
		// src/client/format.ts
		const dateTimeFormatters = /* @__PURE__ */ new Map();
		const priceFormatters = /* @__PURE__ */ new Map();
		const usdAmountFormatters = /* @__PURE__ */ new Map();
		const tokenFormatters = /* @__PURE__ */ new Map();
		function formatTokenPrice(rate, locale) {
			let formatter = priceFormatters.get(locale ?? "");
			if (!formatter) {
				formatter = new Intl.NumberFormat(locale, {
					style: "currency",
					currency: "USD",
					currencyDisplay: "narrowSymbol",
					minimumFractionDigits: 2,
					maximumFractionDigits: 4
				});
				priceFormatters.set(locale ?? "", formatter);
			}
			return formatter.format(rate);
		}
		function formatUsdAmount(amount, locale) {
			const whole = Number.isInteger(amount);
			const key = `${locale ?? ""}:${whole ? "0" : "2"}`;
			let formatter = usdAmountFormatters.get(key);
			if (!formatter) {
				formatter = new Intl.NumberFormat(locale, {
					style: "currency",
					currency: "USD",
					currencyDisplay: "narrowSymbol",
					minimumFractionDigits: whole ? 0 : 2,
					maximumFractionDigits: 2
				});
				usdAmountFormatters.set(key, formatter);
			}
			return formatter.format(amount);
		}
		function formatTokenCount(value, locale) {
			let formatter = tokenFormatters.get(locale ?? "");
			if (!formatter) {
				formatter = new Intl.NumberFormat(locale);
				tokenFormatters.set(locale ?? "", formatter);
			}
			return formatter.format(value);
		}
		const kFormatters = /* @__PURE__ */ new Map();
		function formatKDecimal(k, locale, maxDecimals = 1) {
			const key = `${locale ?? ""}:${maxDecimals}`;
			let formatter = kFormatters.get(key);
			if (!formatter) {
				formatter = new Intl.NumberFormat(locale, { maximumFractionDigits: maxDecimals });
				kFormatters.set(key, formatter);
			}
			return formatter.format(k);
		}
		function formatContextKNumber(value, locale, maxDecimals = 1) {
			return formatKDecimal(Number((value / 1e3).toFixed(maxDecimals)), locale, maxDecimals);
		}
		function formatContextK(value, locale, maxDecimals = 1) {
			return formatContextKNumber(value, locale, maxDecimals) + "K";
		}
		/** Floor to maxDecimals in K so entering the displayed upper limit never exceeds the catalog cap. */
		function formatContextKFloor(value, locale, maxDecimals = 1) {
			const factor = 10 ** maxDecimals;
			return formatKDecimal(Math.floor(value * factor / 1e3) / factor, locale, maxDecimals) + "K";
		}
		/** Ceil to maxDecimals in K so entering the displayed minimum always meets the lower bound. */
		function formatContextKCeil(value, locale, maxDecimals = 1) {
			const factor = 10 ** maxDecimals;
			return formatKDecimal(Math.ceil(value * factor / 1e3) / factor, locale, maxDecimals) + "K";
		}
		/** Locale-safe ungrouped dot-decimal K value (floored) matching parseContextKInput syntax. */
		function formatContextKPlaceholder(value, maxDecimals = 1) {
			const factor = 10 ** maxDecimals;
			const floored = Math.floor(value * factor / 1e3) / factor;
			return String(floored);
		}
		const DEFAULT_DATE_TIME_OPTIONS = {
			year: "numeric",
			month: "numeric",
			day: "numeric",
			hour: "numeric",
			minute: "numeric",
			second: "numeric"
		};
		function formatDateTime(value, locale, options) {
			const date = value instanceof Date ? value : new Date(value);
			const resolved = options ?? DEFAULT_DATE_TIME_OPTIONS;
			const key = `${locale ?? ""}:${options ? JSON.stringify(options) : "default"}`;
			let fmt = dateTimeFormatters.get(key);
			if (!fmt) {
				fmt = new Intl.DateTimeFormat(locale, resolved);
				dateTimeFormatters.set(key, fmt);
			}
			return fmt.format(date);
		}
		function dayText(day, locale) {
			return formatDateTime(day + "T00:00:00Z", locale, {
				month: "short",
				day: "numeric",
				timeZone: "UTC"
			});
		}
		// src/client/theme/tokens.ts
		const CLASSIC_FONT = "\"Anthropic Sans Web\", \"Anthropic Sans\", \"Styrene B\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif";
		const CLASSIC_DISPLAY_FONT = "\"Anthropic Serif Web\", \"Anthropic Serif\", \"Tiempos Text\", Charter, \"Songti SC\", \"Noto Serif SC\", SimSun, Georgia, serif";
		const CLASSIC_NUMBER_FONT = "\"Anthropic Mono Web\", \"Anthropic Mono\", \"SFMono-Regular\", Consolas, \"Liberation Mono\", monospace";
		const NATIVE_FONT = "-apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif";
		const NATIVE_NUMBER_FONT = "\"SFMono-Regular\", Consolas, \"Liberation Mono\", monospace";
		const GO_THEME_FALLBACKS = {
			dark: {
				bg: "#242422",
				surface: "#2d2c29",
				surface2: "#353430",
				border: "#49473f",
				borderStrong: "#8a877d",
				text: "#eceae3",
				muted: "#b7b4a8",
				accent: "#e7a18a",
				accent2: "#b09a87",
				accentSoft: "#49342b",
				quotaMonthly: "#b09a87",
				onAccent: "#382017",
				cacheRead: "#8f8678",
				cacheWrite: "#a5aa8c",
				shadow: "0 18px 48px #00000040",
				success: "#9bc6a7",
				warning: "#d6b274",
				danger: "#e6a09c",
				font: CLASSIC_FONT,
				displayFont: CLASSIC_DISPLAY_FONT,
				numberFont: CLASSIC_NUMBER_FONT,
				radiusSmall: "4px",
				radiusControl: "8px",
				radiusPill: "99px",
				radiusOption: "6px",
				radiusCard: "10px",
				radiusPopover: "12px",
				radiusModal: "14px",
				focusWidth: "2px",
				displayWeight: "400",
				displayTracking: "-.025em"
			},
			light: {
				bg: "#faf9f5",
				surface: "#fffefb",
				surface2: "#f0eee7",
				border: "#dedbd2",
				borderStrong: "#736f66",
				text: "#30312e",
				muted: "#6b6a61",
				accent: "#a94e35",
				accent2: "#8a735f",
				accentSoft: "#f5e7df",
				quotaMonthly: "#8a735f",
				onAccent: "#ffffff",
				cacheRead: "#8a7766",
				cacheWrite: "#787c6b",
				shadow: "0 18px 48px #28261b18",
				success: "#38654c",
				warning: "#8c6526",
				danger: "#a83e42",
				font: CLASSIC_FONT,
				displayFont: CLASSIC_DISPLAY_FONT,
				numberFont: CLASSIC_NUMBER_FONT,
				radiusSmall: "4px",
				radiusControl: "8px",
				radiusPill: "99px",
				radiusOption: "6px",
				radiusCard: "10px",
				radiusPopover: "12px",
				radiusModal: "14px",
				focusWidth: "2px",
				displayWeight: "400",
				displayTracking: "-.025em"
			}
		};
		const NATIVE_THEME_FALLBACKS = {
			dark: {
				bg: "#0f0f0f",
				surface: "#212123",
				surface2: "#292929",
				border: "#3c3c3d",
				borderStrong: "#808288",
				text: "#f5f5f5",
				muted: "#a2a4a6",
				accent: "#7aaaff",
				accent2: "#4ed17e",
				accentSoft: "#1c2b45",
				quotaMonthly: "#a78bfa",
				onAccent: "#0f0f0f",
				cacheRead: "#a2a4a6",
				cacheWrite: "#f7ad31",
				shadow: "0 18px 48px #00000066",
				success: "#4ed17e",
				warning: "#f7ad31",
				danger: "#f87171",
				font: NATIVE_FONT,
				displayFont: NATIVE_FONT,
				numberFont: NATIVE_NUMBER_FONT,
				radiusSmall: "4px",
				radiusControl: "8px",
				radiusPill: "8px",
				radiusOption: "8px",
				radiusCard: "12px",
				radiusPopover: "12px",
				radiusModal: "16px",
				focusWidth: "2px",
				displayWeight: "600",
				displayTracking: "normal"
			},
			light: {
				bg: "#fafafa",
				surface: "#ffffff",
				surface2: "#f5f5f5",
				border: "#e5e5e5",
				borderStrong: "#7f8287",
				text: "#292929",
				muted: "#65676b",
				accent: "#4176e6",
				accent2: "#2f7d4f",
				accentSoft: "#edf3fe",
				quotaMonthly: "#7c5ce6",
				onAccent: "#ffffff",
				cacheRead: "#65676b",
				cacheWrite: "#9a5b07",
				shadow: "0 18px 48px #00000026",
				success: "#2f7d4f",
				warning: "#9a5b07",
				danger: "#b4232d",
				font: NATIVE_FONT,
				displayFont: NATIVE_FONT,
				numberFont: NATIVE_NUMBER_FONT,
				radiusSmall: "4px",
				radiusControl: "8px",
				radiusPill: "8px",
				radiusOption: "8px",
				radiusCard: "12px",
				radiusPopover: "12px",
				radiusModal: "16px",
				focusWidth: "2px",
				displayWeight: "600",
				displayTracking: "normal"
			}
		};
		function nativeTheme(scheme) {
			const fallback = NATIVE_THEME_FALLBACKS[scheme];
			return {
				bg: `var(--dsw-alias-bg-base, ${fallback.bg})`,
				surface: `var(--dsw-alias-bg-layer-1, ${fallback.surface})`,
				surface2: `var(--dsw-alias-bg-layer-2, ${fallback.surface2})`,
				border: `var(--dsw-alias-border-l1, ${fallback.border})`,
				borderStrong: fallback.borderStrong,
				text: `var(--dsw-alias-label-primary, ${fallback.text})`,
				muted: `var(--dsw-alias-label-secondary, ${fallback.muted})`,
				accent: `var(--dsw-alias-brand-primary, ${fallback.accent})`,
				accent2: fallback.accent2,
				quotaMonthly: fallback.quotaMonthly,
				accentSoft: `color-mix(in srgb, var(--dsw-alias-brand-primary, ${fallback.accent}) 16%, var(--dsw-alias-bg-base, ${fallback.bg}))`,
				onAccent: `var(--dsw-alias-bg-base, ${fallback.onAccent})`,
				cacheRead: fallback.cacheRead,
				cacheWrite: fallback.cacheWrite,
				shadow: `var(--dsw-elevation-prominent, ${fallback.shadow})`,
				success: `var(--dsw-alias-state-success-primary, ${fallback.success})`,
				warning: `var(--dsw-alias-state-warn-primary, ${fallback.warning})`,
				danger: `var(--dsw-alias-state-error-primary, ${fallback.danger})`,
				font: `var(--dsw-font-family, var(--dsh-font-family-text, ${fallback.font}))`,
				displayFont: `var(--dsw-font-family, var(--dsh-font-family-text, ${fallback.displayFont}))`,
				numberFont: `var(--ds-font-family-code, var(--dsh-font-family-code, ${fallback.numberFont}))`,
				radiusSmall: `var(--dsw-radius-xs, ${fallback.radiusSmall})`,
				radiusControl: `var(--dsw-radius-sm, ${fallback.radiusControl})`,
				radiusPill: `var(--dsw-radius-sm, ${fallback.radiusPill})`,
				radiusOption: `var(--dsw-radius-sm, ${fallback.radiusOption})`,
				radiusCard: `var(--dsw-radius-md, ${fallback.radiusCard})`,
				radiusPopover: `var(--dsw-radius-md, ${fallback.radiusPopover})`,
				radiusModal: `var(--dsw-radius-lg, ${fallback.radiusModal})`,
				focusWidth: `var(--dsw-focus-ring-width, ${fallback.focusWidth})`,
				displayWeight: fallback.displayWeight,
				displayTracking: fallback.displayTracking
			};
		}
		const GO_THEME_TOKENS = {
			native: {
				dark: nativeTheme("dark"),
				light: nativeTheme("light")
			},
			classic: {
				dark: GO_THEME_FALLBACKS.dark,
				light: GO_THEME_FALLBACKS.light
			}
		};
		const tokenSchemes = new WeakMap([
			[GO_THEME_FALLBACKS.dark, "dark"],
			[GO_THEME_FALLBACKS.light, "light"],
			[NATIVE_THEME_FALLBACKS.dark, "dark"],
			[NATIVE_THEME_FALLBACKS.light, "light"],
			[GO_THEME_TOKENS.native.dark, "dark"],
			[GO_THEME_TOKENS.native.light, "light"]
		]);
		const themeStyleCache = /* @__PURE__ */ new WeakMap();
		function themeStyle(tokens) {
			let style = themeStyleCache.get(tokens);
			if (style) return style;
			const dark = (tokenSchemes.get(tokens) ?? (tokens.bg.trim().toLowerCase().startsWith("#f") ? "light" : "dark")) === "dark";
			style = {
				"--go-bg": tokens.bg,
				"--go-surface": tokens.surface,
				"--go-surface-2": tokens.surface2,
				"--go-surface-sunken": dark ? `color-mix(in srgb, ${tokens.bg} 55%, ${tokens.surface})` : `color-mix(in srgb, ${tokens.surface2} 95%, #000000)`,
				"--go-surface-panel": dark ? `color-mix(in srgb, ${tokens.bg} 40%, ${tokens.surface})` : `color-mix(in srgb, ${tokens.bg} 65%, ${tokens.surface2})`,
				"--go-surface-drawer": dark ? `color-mix(in srgb, ${tokens.surface} 80%, ${tokens.bg})` : tokens.surface2,
				"--go-surface-elevated": dark ? `color-mix(in srgb, ${tokens.surface} 45%, ${tokens.surface2})` : `color-mix(in srgb, ${tokens.surface} 40%, #ffffff)`,
				"--go-surface-3": dark ? `color-mix(in srgb, ${tokens.surface2} 95%, #ffffff)` : `color-mix(in srgb, ${tokens.surface} 45%, ${tokens.surface2})`,
				"--go-border": tokens.border,
				"--go-border-subtle": `color-mix(in srgb, ${tokens.border} 60%, transparent)`,
				"--go-border-strong": tokens.borderStrong,
				"--go-border-elevated": dark ? `color-mix(in srgb, ${tokens.borderStrong} 52%, ${tokens.border})` : `color-mix(in srgb, ${tokens.borderStrong} 40%, ${tokens.border})`,
				"--go-highlight": dark ? "color-mix(in srgb, #ffffff 7%, transparent)" : "color-mix(in srgb, #ffffff 80%, transparent)",
				"--go-highlight-soft": dark ? "color-mix(in srgb, #ffffff 4%, transparent)" : "color-mix(in srgb, #ffffff 60%, transparent)",
				"--go-card-shadow": dark ? "inset 0 1px 0 var(--go-highlight-soft)" : "0 1px 2px #0000000b",
				"--go-tile-shadow": dark ? "inset 0 1px 0 var(--go-highlight), 0 1px 3px #00000033" : "0 1px 3px #00000012",
				"--go-text": tokens.text,
				"--go-muted": tokens.muted,
				"--go-muted-soft": `color-mix(in srgb, ${tokens.muted} 86%, ${tokens.surface})`,
				"--go-accent": tokens.accent,
				"--go-accent-2": tokens.accent2,
				"--go-quota-monthly": tokens.quotaMonthly,
				"--go-accent-soft": tokens.accentSoft,
				"--go-on-accent": tokens.onAccent,
				"--go-cache-read": tokens.cacheRead,
				"--go-cache-write": tokens.cacheWrite,
				"--go-shadow": tokens.shadow,
				"--go-success": tokens.success,
				"--go-warning": tokens.warning,
				"--go-danger": tokens.danger,
				"--go-font": tokens.font,
				"--go-display-font": tokens.displayFont,
				"--go-number-font": tokens.numberFont,
				"--go-fs-2xs": "11px",
				"--go-fs-xs": "12px",
				"--go-fs-sm": "13px",
				"--go-fs-md": "15px",
				"--go-fs-lg": "18px",
				"--go-fs-xl": "24px",
				"--go-fs-2xl": "28px",
				"--go-radius-small": tokens.radiusSmall,
				"--go-radius-control": tokens.radiusControl,
				"--go-radius-pill": tokens.radiusPill,
				"--go-radius-option": tokens.radiusOption,
				"--go-radius-card": tokens.radiusCard,
				"--go-radius-popover": tokens.radiusPopover,
				"--go-radius-modal": tokens.radiusModal,
				"--go-focus-width": tokens.focusWidth,
				"--go-display-weight": tokens.displayWeight,
				"--go-display-tracking": tokens.displayTracking,
				"--go-track": `color-mix(in srgb, ${tokens.text} 18%, transparent)`
			};
			themeStyleCache.set(tokens, style);
			return style;
		}
		// src/client/theme/host-scheme.ts
		function hostSchemeOf(ctx) {
			return {
				getSnapshot: () => ctx.theme.getTheme().active.colorScheme,
				subscribe: (listener) => ctx.on("theme/change", listener)
			};
		}
		const Scheme = (0, react.createContext)("light");
		const light = () => "light";
		const noSubscription$3 = () => () => {};
		function HostSchemeProvider({ source, children }) {
			const scheme = (0, react.useSyncExternalStore)(source?.subscribe ?? noSubscription$3, source?.getSnapshot ?? light, light);
			return (0, react.createElement)(Scheme.Provider, { value: scheme }, children);
		}
		function useHostScheme() {
			return (0, react.useContext)(Scheme);
		}
		function useGoThemeTokens(theme = DEFAULT_OPENCODE_GO_THEME) {
			return GO_THEME_TOKENS[theme][useHostScheme()];
		}
		// src/client/usage/use-account-history.ts
		const DAY_MS = 864e5;
		function utcToday() {
			return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
		}
		/** A visible overview owns one request. Never carry yesterday's or another identity's rows forward. */
		function useAccountHistory(active, accountRef, range, read, identity = "") {
			const reader = (0, react.useRef)(read);
			reader.current = read;
			const [snapshot, setSnapshot] = (0, react.useState)();
			const reload = (0, react.useRef)(() => {});
			const key = JSON.stringify([
				identity,
				accountRef,
				range
			]);
			const enabled = active && !!read && !!accountRef;
			(0, react.useEffect)(() => {
				if (!enabled) return;
				let pending;
				let timer;
				const load = (force = false) => {
					clearTimeout(timer);
					pending?.abort();
					if (!force && document.visibilityState === "hidden" || !reader.current) return;
					const controller = new AbortController();
					pending = controller;
					const day = utcToday();
					const requestKey = key + day;
					setSnapshot((old) => ({
						key: requestKey,
						loading: true,
						report: old?.key === requestKey ? old.report : void 0
					}));
					const query = {
						accountRef,
						range,
						includeDays: true,
						...force ? { refresh: true } : {}
					};
					reader.current(query, controller.signal).then((report) => {
						if (controller.signal.aborted || day !== utcToday()) return;
						if (report.accountRef !== accountRef || report.period !== range) throw new Error("History identity mismatch");
						if (!report.byDay?.length) throw new Error("Missing daily usage history");
						setSnapshot({
							key: requestKey,
							report: {
								...report,
								byDay: report.byDay
							},
							loading: false
						});
					}).catch((failure) => {
						if (!controller.signal.aborted) setSnapshot({
							key: requestKey,
							failure,
							loading: false
						});
					});
					timer = setTimeout(load, Math.min(6e4, DAY_MS - Date.now() % DAY_MS));
				};
				const visibility = () => load();
				reload.current = () => load(true);
				document.addEventListener("visibilitychange", visibility);
				load();
				return () => {
					reload.current = () => {};
					clearTimeout(timer);
					pending?.abort();
					document.removeEventListener("visibilitychange", visibility);
				};
			}, [
				enabled,
				accountRef,
				key,
				range
			]);
			const current = enabled && snapshot?.key === key + utcToday() ? snapshot : void 0;
			return {
				report: current?.report ?? null,
				loading: current?.loading ?? enabled,
				failure: current?.failure,
				refresh: () => reload.current()
			};
		}
		// src/client/usage/AnalyticsDialog.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/usage/AnalyticsDialog.module.css", ".JIvxJW_shell[role=dialog]{border-radius:var(--go-radius-modal);overscroll-behavior:contain;scrollbar-gutter:stable;--scrollbar-thumb:var(--go-border-strong);--scrollbar-track:transparent;scrollbar-width:auto;scrollbar-color:var(--scrollbar-thumb) var(--scrollbar-track);gap:0;width:min(1100px,100%);min-width:0;min-height:0;max-height:100%;padding:0;overflow:auto;container-type:inline-size}.JIvxJW_shell:hover{--scrollbar-thumb:var(--go-muted)}.JIvxJW_dashboard{color:var(--go-text);background:var(--go-bg);font-family:var(--go-font);font-size:var(--go-fs-sm);-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto;--go-model-0:var(--go-accent);--go-model-1:var(--go-accent-2);--go-model-2:var(--go-cache-write);--go-model-3:var(--go-quota-monthly);--go-model-4:color-mix(in srgb, var(--go-accent) 62%, var(--go-accent-2));--go-model-5:var(--go-cache-read);flex-direction:column;flex-shrink:0;gap:16px;padding:22px 28px 24px;line-height:1.5;display:flex}.JIvxJW_dashboard,.JIvxJW_dashboard *{box-sizing:border-box}.JIvxJW_dashboard button{font:inherit;cursor:pointer;color:inherit}.JIvxJW_dashboard button:disabled{cursor:default;opacity:.45}.JIvxJW_dashboard button:focus-visible,.JIvxJW_tableScroll:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.JIvxJW_dashboard[data-variant=page]{height:auto;min-height:0;max-height:none;padding:0}.JIvxJW_dashboard[data-variant=page] .JIvxJW_header,.JIvxJW_dashboard[data-variant=page] .JIvxJW_heading{display:none}.JIvxJW_srOnly{clip-path:inset(50%);white-space:nowrap;border:0;block-size:1px;inline-size:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.JIvxJW_header{justify-content:space-between;align-items:center;gap:12px;display:flex}.JIvxJW_brand{font-family:var(--go-display-font);font-size:var(--go-fs-lg);font-weight:var(--go-display-weight);letter-spacing:var(--go-display-tracking);align-items:center;gap:10px;display:flex}.JIvxJW_brandIcon{background:var(--go-accent-soft);border-radius:var(--go-radius-control);width:32px;height:32px;color:var(--go-accent);flex:none;place-items:center;display:grid}.JIvxJW_brandIcon svg{width:17px;height:17px}.JIvxJW_heading{justify-content:space-between;align-items:center;gap:16px;display:flex}.JIvxJW_headingTitle{font-family:var(--go-display-font);font-size:var(--go-fs-xl);line-height:1.25;font-weight:var(--go-display-weight);letter-spacing:var(--go-display-tracking);margin:0 0 4px}.JIvxJW_heading p{font-size:var(--go-fs-xs);color:var(--go-muted);margin:0}.JIvxJW_source{color:var(--go-muted);font-size:var(--go-fs-2xs);white-space:nowrap;align-items:center;gap:7px;display:flex}.JIvxJW_source i{background:var(--go-success);border-radius:50%;width:5px;height:5px}.JIvxJW_toolbar{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px 14px;display:flex}.JIvxJW_toolbarLeft,.JIvxJW_toolbarRight{flex-wrap:wrap;align-items:center;gap:8px;min-width:0;display:flex}.JIvxJW_statusStamp{font-size:var(--go-fs-2xs);font-family:var(--go-number-font);font-variant-numeric:tabular-nums;color:var(--go-muted-soft);align-items:center;gap:8px;padding-inline-start:4px;display:inline-flex}.JIvxJW_rangeGroup,.JIvxJW_segmented{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);align-items:center;gap:2px;padding:2px;display:inline-flex}.JIvxJW_rangeGroup button,.JIvxJW_segmented button{border-radius:calc(var(--go-radius-option) - 1px);min-height:26px;color:var(--go-muted);font-size:var(--go-fs-xs);white-space:nowrap;background:0 0;border:1px solid #0000;padding:3px 10px;transition:color .12s,background-color .12s,border-color .12s}.JIvxJW_rangeGroup button:hover,.JIvxJW_segmented button:hover{color:var(--go-text)}.JIvxJW_rangeGroup button[aria-pressed=true],.JIvxJW_segmented button[aria-pressed=true]{background:var(--go-surface-2);border-color:var(--go-border);color:var(--go-text);font-weight:500}.JIvxJW_utc{color:var(--go-muted-soft);font-size:var(--go-fs-2xs);font-family:var(--go-number-font);padding-inline:2px}.JIvxJW_toolbarActions{align-items:center;gap:7px;display:flex}.JIvxJW_iconButton{border:1px solid var(--go-border);border-radius:var(--go-radius-control);background:var(--go-surface);width:32px;height:32px;color:var(--go-muted);place-items:center;padding:0;transition:background-color .12s,border-color .12s,color .12s;display:inline-grid}.JIvxJW_iconButton svg{flex:none;width:15px;height:15px}.JIvxJW_iconButton:hover{background:var(--go-surface-2);border-color:var(--go-border-strong);color:var(--go-text)}.JIvxJW_iconButton[data-loading=true] svg{animation:.8s linear infinite JIvxJW_spin}.JIvxJW_densityButton{border:1px solid var(--go-border);background:var(--go-surface);border-radius:var(--go-radius-control);min-height:30px;font-size:var(--go-fs-xs);color:var(--go-muted);white-space:nowrap;justify-content:center;align-items:center;gap:6px;padding:5px 10px;transition:background-color .12s,border-color .12s,color .12s;display:inline-flex}.JIvxJW_densityButton[aria-pressed=true]{border-color:var(--go-border-strong);background:var(--go-surface-2);color:var(--go-text)}.JIvxJW_densityButton:hover{background:var(--go-surface-2);border-color:var(--go-border-strong);color:var(--go-text)}.JIvxJW_overviewBand{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);box-shadow:var(--go-card-shadow);grid-template-columns:minmax(0,1fr) 288px;display:grid;overflow:clip}.JIvxJW_overviewBand[data-solo=true]{grid-template-columns:minmax(0,1fr)}.JIvxJW_overviewHistory{flex-direction:column;min-width:0;display:flex}.JIvxJW_bandKicker{font-size:var(--go-fs-2xs);color:var(--go-muted);justify-content:space-between;align-items:center;gap:12px;padding:11px 18px 0;display:flex}.JIvxJW_bandKickerLeft{align-items:center;gap:8px;min-width:0;display:inline-flex}.JIvxJW_bandKickerTitle{color:var(--go-text);font-weight:500}.JIvxJW_bandKickerMono{font-family:var(--go-number-font);font-size:var(--go-fs-2xs);color:var(--go-muted-soft);font-variant-numeric:tabular-nums}.JIvxJW_kpis{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px 0;padding:13px 18px 15px;display:grid}.JIvxJW_kpis>div{border-inline-start:1px solid var(--go-border-subtle);flex-direction:column;min-width:0;padding-inline:16px;display:flex}.JIvxJW_kpis>div:first-child{border-inline-start:0;padding-inline-start:0}.JIvxJW_kpis>div:last-child{padding-inline-end:0}.JIvxJW_kpis>div>span{font-size:var(--go-fs-2xs);color:var(--go-muted);line-height:1.3}.JIvxJW_kpis strong{font:600 var(--go-fs-xl)/1.18 var(--go-font);font-variant-numeric:tabular-nums;letter-spacing:-.025em;color:var(--go-text);white-space:nowrap;text-overflow:ellipsis;margin-block:5px 4px;display:block;overflow:hidden}.JIvxJW_kpis strong em,.JIvxJW_kpiUnitSuffix{font-size:var(--go-fs-sm);color:var(--go-muted);letter-spacing:0;margin-inline-start:2px;font-style:normal;font-weight:500}.JIvxJW_kpiUnitPrefix{font-size:var(--go-fs-sm);color:var(--go-muted);letter-spacing:0;margin-inline-end:2px;font-weight:500}.JIvxJW_kpis small{font-size:var(--go-fs-2xs);color:var(--go-muted-soft);font-variant-numeric:tabular-nums;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.JIvxJW_amountKpi strong{color:var(--go-text)}.JIvxJW_mixFooter{border-block-start:1px solid var(--go-border-subtle);flex-direction:column;gap:8px;margin-block-start:auto;padding:10px 18px 12px;display:flex}.JIvxJW_mixBar{background:var(--go-track);border-radius:2px;gap:2px;block-size:4px;display:flex;overflow:hidden}.JIvxJW_mixSeg{border-radius:1px;block-size:100%;min-inline-size:3px;display:block}.JIvxJW_mixLegend{font-size:var(--go-fs-2xs);color:var(--go-muted);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 14px;display:flex}.JIvxJW_mixItem{white-space:nowrap;align-items:center;gap:5px;display:inline-flex}.JIvxJW_mixItem i{border-radius:1.5px;flex:none;block-size:6px;inline-size:6px}.JIvxJW_mixVal{font-family:var(--go-number-font);font-variant-numeric:tabular-nums;color:var(--go-text);font-weight:400}.JIvxJW_mixPct{font-family:var(--go-number-font);font-variant-numeric:tabular-nums;color:var(--go-muted-soft)}.JIvxJW_overviewQuota{border-inline-start:1px solid var(--go-border);background:var(--go-surface-sunken);flex-direction:column;min-width:0;display:flex}.JIvxJW_quotaStandalone{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);box-shadow:var(--go-card-shadow);flex-direction:column;display:flex;overflow:clip}.JIvxJW_quotaStandalone .JIvxJW_quotaRows{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;display:grid}.JIvxJW_quotaHead{font-size:var(--go-fs-2xs);justify-content:space-between;align-items:center;gap:8px;padding:11px 16px 0;display:flex}.JIvxJW_quotaTitle{color:var(--go-text);font-weight:500}.JIvxJW_quotaScope{color:var(--go-muted-soft);font-family:var(--go-number-font);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.JIvxJW_quotaRows{flex-direction:column;flex:1;justify-content:center;gap:12px;padding:13px 16px 14px;display:flex}.JIvxJW_quotaWindow{flex-direction:column;gap:6px;min-width:0;display:flex}.JIvxJW_quotaMeta{font-size:var(--go-fs-xs);align-items:baseline;gap:8px;display:flex}.JIvxJW_quotaName{color:var(--go-text);flex:none}.JIvxJW_quotaReset{min-width:0;font-size:var(--go-fs-2xs);color:var(--go-muted-soft);text-overflow:ellipsis;white-space:nowrap;flex:1;overflow:hidden}.JIvxJW_quotaWindow b{font-weight:500;font-family:var(--go-number-font);color:var(--go-text);font-variant-numeric:tabular-nums;flex:none}.JIvxJW_quotaWindow[data-level=high] b{color:var(--go-warning)}.JIvxJW_quotaWindow[data-level=limited] b{color:var(--go-danger)}.JIvxJW_quotaWindow progress{appearance:none;background:var(--go-track);--go-progress:var(--go-accent);width:100%;height:4px;accent-color:var(--go-progress);border:0;border-radius:99px;margin:0;display:block;overflow:hidden}.JIvxJW_quotaWindow progress::-webkit-progress-bar{background:0 0}.JIvxJW_quotaWindow progress::-webkit-progress-value{background:var(--go-progress);border-radius:99px}.JIvxJW_quotaWindow progress::-moz-progress-bar{background:var(--go-progress);border-radius:99px}.JIvxJW_quotaWindow[data-tier=weekly] progress{--go-progress:var(--go-success)}.JIvxJW_quotaWindow[data-tier=monthly] progress{--go-progress:var(--go-quota-monthly)}.JIvxJW_quotaWindow[data-level=high] progress{--go-progress:var(--go-warning)}.JIvxJW_quotaWindow[data-level=limited] progress{--go-progress:var(--go-danger)}.JIvxJW_quotaUnavailable{font-size:var(--go-fs-xs);color:var(--go-muted);margin:0;padding:14px 16px}.JIvxJW_trend,.JIvxJW_models{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);box-shadow:var(--go-card-shadow)}.JIvxJW_sectionHead{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px 16px;padding:14px 18px 0;display:flex}.JIvxJW_sectionTitleGroup{flex-wrap:wrap;align-items:baseline;gap:10px;min-width:0;display:flex}.JIvxJW_sectionHead h2{font-family:var(--go-display-font);font-size:var(--go-fs-md);font-weight:var(--go-display-weight);color:var(--go-text);margin:0;line-height:1.3}.JIvxJW_sectionMeta{font-size:var(--go-fs-xs);color:var(--go-muted);font-variant-numeric:tabular-nums}.JIvxJW_sectionActions{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.JIvxJW_chartSubbar{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 16px;min-block-size:36px;padding:10px 18px 8px;display:flex}.JIvxJW_chartSubbarRight{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.JIvxJW_legend{font-size:var(--go-fs-xs);color:var(--go-muted);flex-wrap:wrap;align-items:center;gap:4px 12px;display:flex}.JIvxJW_legend span,.JIvxJW_legendBtn{align-items:center;gap:6px;display:inline-flex}.JIvxJW_legendBtn{border-radius:var(--go-radius-small);color:var(--go-text);background:0 0;border:0;margin-inline:-6px 0;padding:3px 6px;transition:opacity .12s,background-color .12s}.JIvxJW_legendBtn:hover{background:var(--go-surface-panel)}.JIvxJW_legendBtn[data-hidden=true]{opacity:.42;color:var(--go-muted);text-decoration:line-through}.JIvxJW_legend i{border-radius:2px;flex:none;width:8px;height:8px}.JIvxJW_quickFilterBtn{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-small);min-height:24px;color:var(--go-muted);font-size:var(--go-fs-2xs);white-space:nowrap;background:0 0;align-items:center;gap:5px;padding:2px 8px;transition:border-color .12s,background-color .12s,color .12s;display:inline-flex}.JIvxJW_quickFilterBtn svg{flex:none;width:12px;height:12px}.JIvxJW_quickFilterBtn:hover{border-color:var(--go-border-strong);color:var(--go-text)}.JIvxJW_quickFilterBtn[aria-pressed=true]{border-color:color-mix(in srgb, var(--go-accent) 45%, var(--go-border));background:var(--go-accent-soft);color:var(--go-text)}.JIvxJW_pinnedPill{border:1px solid color-mix(in srgb, var(--go-accent) 42%, var(--go-border));border-radius:var(--go-radius-small);background:var(--go-accent-soft);min-height:24px;font-size:var(--go-fs-2xs);color:var(--go-text);font-variant-numeric:tabular-nums;align-items:center;gap:7px;padding:2px 5px 2px 9px;display:inline-flex}.JIvxJW_pinnedVal{font-weight:500;font-family:var(--go-number-font)}.JIvxJW_pinnedClear{width:18px;height:18px;color:var(--go-muted);background:0 0;border:0;border-radius:3px;place-items:center;padding:0;display:inline-grid}.JIvxJW_pinnedClear svg{width:11px;height:11px}.JIvxJW_pinnedClear:hover{background:var(--go-surface-2);color:var(--go-text)}.JIvxJW_dashboard [data-part=inputTokens],.JIvxJW_dashboard [data-part=requests]{background:var(--go-accent)}.JIvxJW_dashboard [data-part=outputTokens],.JIvxJW_dashboard [data-part=costMicroCents]{background:var(--go-accent-2)}.JIvxJW_dashboard [data-part=cacheWriteTokens]{background:var(--go-cache-write)}.JIvxJW_dashboard [data-part=cacheReadTokens]{background:color-mix(in srgb, var(--go-cache-read) 58%, var(--go-surface))}.JIvxJW_dayBar[data-selected=true] [data-part=cacheReadTokens],.JIvxJW_dayBar:hover [data-part=cacheReadTokens]{background:color-mix(in srgb, var(--go-cache-read) 76%, var(--go-surface))}.JIvxJW_chartBody{padding:2px 18px 15px;position:relative}.JIvxJW_chartScroll{overscroll-behavior-x:contain;--scrollbar-thumb:var(--go-border-strong);--scrollbar-track:transparent;scrollbar-width:auto;scrollbar-color:var(--scrollbar-thumb) var(--scrollbar-track);overflow-x:auto}.JIvxJW_chartScroll:hover{--scrollbar-thumb:var(--go-muted)}.JIvxJW_chart{grid-template-rows:196px 24px;grid-template-columns:56px minmax(0,1fr);padding-block-start:10px;display:grid}.JIvxJW_yAxis{color:var(--go-muted-soft);font:var(--go-fs-2xs)/1 var(--go-number-font);font-variant-numeric:tabular-nums;white-space:nowrap;user-select:none;flex-direction:column;grid-area:1/1;justify-content:space-between;align-items:flex-end;padding-inline-end:10px;display:flex}.JIvxJW_yAxis span:first-child{transform:translateY(-4px)}.JIvxJW_yAxis span:last-child{transform:translateY(3px)}.JIvxJW_plot{isolation:isolate;grid-area:1/2;gap:4px;display:grid;position:relative}.JIvxJW_gridlines{pointer-events:none;z-index:-1;flex-direction:column;justify-content:space-between;display:flex;position:absolute;inset:0}.JIvxJW_gridlines i{border-block-start:1px dashed var(--go-border-subtle);width:100%}.JIvxJW_gridlines i:last-child{border-block-start-style:solid;border-block-start-color:var(--go-border)}.JIvxJW_dayBar{background:0 0;border:0;border-radius:3px 3px 0 0;flex-direction:column;justify-content:flex-end;align-items:stretch;min-width:0;height:100%;padding:0;transition:opacity .12s,background-color .12s;display:flex;position:relative}.JIvxJW_plot[data-has-hover=true] .JIvxJW_dayBar:not([data-selected=true]){opacity:.45}.JIvxJW_dayBar:hover,.JIvxJW_dayBar[data-selected=true]{background:var(--go-surface-panel);opacity:1}.JIvxJW_dayBar:hover:before,.JIvxJW_dayBar[data-selected=true]:before{content:\"\";background:color-mix(in srgb, var(--go-border-strong) 42%, transparent);z-index:-1;pointer-events:none;inline-size:1px;position:absolute;inset-block:0;inset-inline-start:50%}.JIvxJW_dayBar[data-pinned=true]:before{background:color-mix(in srgb, var(--go-accent) 55%, transparent)}.JIvxJW_peakDot{background:var(--go-accent);opacity:.85;pointer-events:none;border-radius:50%;block-size:4px;inline-size:4px;position:absolute;inset-inline-start:50%;transform:translate(-50%)}.JIvxJW_barStack{width:100%;max-inline-size:26px;min-height:0;opacity:var(--go-chart-bar-opacity,.88);border-radius:2px 2px 0 0;flex-direction:column-reverse;margin-inline:auto;transition:opacity .12s,height .22s;display:flex;overflow:hidden}.JIvxJW_dayBar[data-selected=true] .JIvxJW_barStack,.JIvxJW_dayBar:hover .JIvxJW_barStack{opacity:1}.JIvxJW_barStack i{min-height:0;display:block}.JIvxJW_zeroDot{background:var(--go-border-strong);opacity:.5;border-radius:1px;block-size:2px;inline-size:4px;position:absolute;inset-block-end:0;inset-inline-start:50%;transform:translate(-50%)}.JIvxJW_xAxis{font:var(--go-fs-2xs)/1 var(--go-number-font);font-variant-numeric:tabular-nums;color:var(--go-muted-soft);user-select:none;grid-area:2/2;justify-content:space-between;align-items:flex-end;padding-block-start:7px;display:flex}.JIvxJW_chartTooltip{z-index:20;border:1px solid var(--go-border);border-radius:var(--go-radius-control);background:var(--go-surface-2);inline-size:216px;box-shadow:var(--go-shadow);pointer-events:none;opacity:0;font-size:var(--go-fs-2xs);padding:10px 12px;transition:opacity .11s,transform .11s;position:absolute;inset-block-start:8px;transform:translateY(3px)}.JIvxJW_chartTooltip[data-visible=true]{opacity:1;transform:translateY(0)}.JIvxJW_ttHead{border-block-end:1px solid var(--go-border-subtle);justify-content:space-between;align-items:baseline;gap:8px;margin-block-end:6px;padding-block-end:6px;display:flex}.JIvxJW_ttHead strong{font-size:var(--go-fs-xs);color:var(--go-text);font-weight:600}.JIvxJW_ttHead small{font-family:var(--go-number-font);color:var(--go-muted-soft);font-size:10px}.JIvxJW_ttRows{flex-direction:column;gap:4px;display:flex}.JIvxJW_ttRow{color:var(--go-muted);justify-content:space-between;align-items:center;gap:10px;display:flex}.JIvxJW_ttRow[data-dimmed=true]{opacity:.4}.JIvxJW_ttRow b{font-weight:400;font-family:var(--go-number-font);font-variant-numeric:tabular-nums;color:var(--go-text)}.JIvxJW_ttLabel{align-items:center;gap:6px;display:inline-flex}.JIvxJW_ttLabel i{border-radius:1.5px;flex:none;block-size:6px;inline-size:6px}.JIvxJW_ttSep{background:var(--go-border-subtle);block-size:1px;margin-block:3px}.JIvxJW_distStrip{border-block-end:1px solid var(--go-border-subtle);flex-direction:column;gap:8px;padding:12px 18px 13px;display:flex}.JIvxJW_distBar{background:var(--go-track);border-radius:3px;gap:2px;block-size:6px;display:flex;overflow:hidden}.JIvxJW_distSeg{border:0;border-radius:1.5px;block-size:100%;min-inline-size:3px;padding:0;transition:opacity .12s,filter .12s}.JIvxJW_distBar[data-has-focus=true] .JIvxJW_distSeg:not([data-focused=true]){opacity:.32}.JIvxJW_distSeg[data-focused=true]{filter:brightness(1.1)}.JIvxJW_distSummary{flex-wrap:wrap;align-items:center;gap:5px 16px;display:flex}.JIvxJW_distChip{color:var(--go-muted);font-size:var(--go-fs-2xs);background:0 0;border:0;align-items:center;gap:6px;padding:1px 0;transition:color .12s;display:inline-flex}.JIvxJW_distChip:hover,.JIvxJW_distChip[data-focused=true]{color:var(--go-text)}.JIvxJW_distChip i{border-radius:2px;flex:none;block-size:7px;inline-size:7px}.JIvxJW_distChip small{font-family:var(--go-number-font);font-variant-numeric:tabular-nums;color:var(--go-muted-soft)}.JIvxJW_tableWrap{position:relative}.JIvxJW_tableWrap:before,.JIvxJW_tableWrap:after{content:\"\";pointer-events:none;z-index:3;opacity:0;width:22px;transition:opacity .14s;position:absolute;inset-block:0}.JIvxJW_tableWrap:before{background:linear-gradient(to right, var(--go-surface), transparent);inset-inline-start:0}.JIvxJW_tableWrap:after{background:linear-gradient(to left, var(--go-surface), transparent);inset-inline-end:0}.JIvxJW_tableWrap[data-scroll-left=true]:before,.JIvxJW_tableWrap[data-scroll-right=true]:after{opacity:.9}.JIvxJW_tableScroll{overscroll-behavior-x:contain;--scrollbar-thumb:var(--go-border-strong);--scrollbar-track:transparent;scrollbar-width:auto;scrollbar-color:var(--scrollbar-thumb) var(--scrollbar-track);overflow:auto}.JIvxJW_tableScroll:hover{--scrollbar-thumb:var(--go-muted)}@supports not (scrollbar-color:auto){.JIvxJW_shell::-webkit-scrollbar,.JIvxJW_chartScroll::-webkit-scrollbar,.JIvxJW_tableScroll::-webkit-scrollbar{width:12px;height:12px}.JIvxJW_shell::-webkit-scrollbar-track,.JIvxJW_chartScroll::-webkit-scrollbar-track,.JIvxJW_tableScroll::-webkit-scrollbar-track{background:var(--scrollbar-track)}.JIvxJW_shell::-webkit-scrollbar-thumb,.JIvxJW_chartScroll::-webkit-scrollbar-thumb,.JIvxJW_tableScroll::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);background-clip:content-box;border:3px solid #0000;border-radius:999px}}.JIvxJW_modelTable{border-collapse:separate;border-spacing:0;width:100%;font-size:var(--go-fs-xs)}.JIvxJW_modelTable[data-dense=full]{min-width:840px}.JIvxJW_modelTable thead th{color:var(--go-muted);font-size:var(--go-fs-2xs);text-align:end;border-block-end:1px solid var(--go-border-subtle);white-space:nowrap;background:var(--go-surface);padding:9px 12px;font-weight:500}.JIvxJW_modelTable thead th.JIvxJW_stickyCol{z-index:3;text-align:start;padding-inline:18px 12px;position:sticky;inset-inline-start:0}.JIvxJW_modelTable thead th:last-child{padding-inline-end:18px}.JIvxJW_modelTable th button{color:inherit;background:0 0;border:0;padding:2px 0}.JIvxJW_modelTable th button:hover{color:var(--go-text)}.JIvxJW_modelRow{cursor:pointer}.JIvxJW_modelRow:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:-2px}.JIvxJW_modelRow th.JIvxJW_stickyCol{z-index:2;text-align:start;border-block-end:1px solid var(--go-border-subtle);background:var(--go-surface);white-space:nowrap;padding:10px 12px 10px 18px;font-family:inherit;font-weight:400;position:sticky;inset-inline-start:0}.JIvxJW_tableWrap[data-scroll-left=true] th.JIvxJW_stickyCol{border-inline-end:1px solid var(--go-border-subtle)}.JIvxJW_modelRow td{text-align:end;border-block-end:1px solid var(--go-border-subtle);font-family:var(--go-number-font);font-variant-numeric:tabular-nums;color:var(--go-muted);white-space:nowrap;padding:10px 12px}.JIvxJW_modelRow td:last-child{padding-inline-end:18px}.JIvxJW_modelRow:last-child th.JIvxJW_stickyCol,.JIvxJW_modelRow:last-child td{border-block-end:0}.JIvxJW_modelRow:hover td,.JIvxJW_modelRow:hover th.JIvxJW_stickyCol,.JIvxJW_modelRow[data-focused=true] td,.JIvxJW_modelRow[data-focused=true] th.JIvxJW_stickyCol{background:var(--go-surface-panel)}.JIvxJW_modelRow[data-highlighted=true] td,.JIvxJW_modelRow[data-highlighted=true] th.JIvxJW_stickyCol{background:color-mix(in srgb, var(--go-accent) 8%, var(--go-surface-2));border-block-end-color:#0000}.JIvxJW_modelRow[data-highlighted=true] th.JIvxJW_stickyCol{box-shadow:inset 3px 0 0 var(--go-accent)}.JIvxJW_modelCell{align-items:center;gap:9px;min-inline-size:148px;display:flex}.JIvxJW_rowChevron{color:var(--go-muted-soft);flex:none;place-items:center;margin-inline-end:-2px;transition:transform .15s,color .12s;display:inline-grid}.JIvxJW_rowChevron svg{width:12px;height:12px}.JIvxJW_modelRow[data-highlighted=true] .JIvxJW_rowChevron{color:var(--go-text);transform:rotate(90deg)}.JIvxJW_modelSwatch{background:var(--go-swatch,var(--go-accent));border-radius:2px;flex:none;block-size:8px;inline-size:8px}.JIvxJW_modelIdentity{flex-direction:column;min-width:0;display:flex}.JIvxJW_modelIdentity strong{color:var(--go-text);font-weight:500;line-height:1.3}.JIvxJW_modelIdentity small{font-family:var(--go-number-font);font-size:var(--go-fs-2xs);color:var(--go-muted-soft);line-height:1.3}.JIvxJW_shareCell{justify-content:flex-end;align-items:center;gap:8px;display:inline-flex}.JIvxJW_rankTrack{inline-size:54px;background:var(--go-track);border-radius:99px;flex:none;height:4px;display:block;overflow:hidden}.JIvxJW_rankTrack i{background:var(--go-accent);border-radius:inherit;height:100%;display:block}.JIvxJW_sharePct{text-align:end;min-inline-size:42px;color:var(--go-muted);font-size:var(--go-fs-xs)}.JIvxJW_modelRow td.JIvxJW_cellPrimary{color:var(--go-text);font-weight:500}.JIvxJW_drawerRow td{background:color-mix(in srgb, var(--go-accent) 8%, var(--go-surface-2));border-block-end:1px solid var(--go-border-subtle);text-align:start;padding:0 18px 13px 42px}.JIvxJW_drawerInner{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);font-size:var(--go-fs-2xs);flex-wrap:wrap;align-items:center;gap:10px 22px;padding:10px 14px;display:flex}.JIvxJW_drawerStat{flex-direction:column;gap:2px;display:flex}.JIvxJW_drawerLabel{color:var(--go-muted);align-items:center;gap:5px;display:inline-flex}.JIvxJW_drawerLabel i{border-radius:1.5px;flex:none;block-size:6px;inline-size:6px}.JIvxJW_drawerStat b{font-weight:500;font-family:var(--go-number-font);font-variant-numeric:tabular-nums;font-size:var(--go-fs-xs);color:var(--go-text)}.JIvxJW_footer{font-size:var(--go-fs-2xs);color:var(--go-muted-soft);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 20px;padding-block-start:2px;display:flex}.JIvxJW_notice{background:color-mix(in srgb, var(--go-warning) 8%, var(--go-bg));color:var(--go-text);border:1px solid color-mix(in srgb, var(--go-warning) 35%, var(--go-border));border-radius:var(--go-radius-control);font-size:var(--go-fs-xs);justify-content:space-between;align-items:center;gap:15px;margin:0;padding:11px 14px;display:flex}.JIvxJW_notice button{color:var(--go-accent);white-space:nowrap;background:0 0;border:0;padding:4px}.JIvxJW_state{min-height:360px;color:var(--go-muted);flex-direction:column;justify-content:center;align-items:center;gap:8px;display:flex}.JIvxJW_state>svg,.JIvxJW_empty>svg{opacity:.5;width:28px;height:28px}.JIvxJW_empty{color:var(--go-muted);border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);font-size:var(--go-fs-xs);justify-content:center;align-items:center;gap:10px;padding:24px 16px;display:flex}.JIvxJW_spinner{border:2px solid var(--go-border);border-top-color:var(--go-accent);border-radius:50%;width:20px;height:20px;animation:.8s linear infinite JIvxJW_spin}@keyframes JIvxJW_spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.JIvxJW_spinner,.JIvxJW_iconButton[data-loading=true] svg{animation:none}.JIvxJW_barStack,.JIvxJW_chartTooltip,.JIvxJW_rowChevron{transition:none}}@container (width<=820px){.JIvxJW_overviewBand{grid-template-columns:minmax(0,1fr)}.JIvxJW_overviewQuota{border-inline-start:0;border-block-start:1px solid var(--go-border)}.JIvxJW_quotaRows{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;display:grid}}@container (width<=760px){.JIvxJW_dashboard{min-height:100%;padding:20px 18px}.JIvxJW_dashboard[data-variant=page]{padding:0}.JIvxJW_heading .JIvxJW_source{display:none}.JIvxJW_toolbar{gap:8px}.JIvxJW_modelTable thead th,.JIvxJW_modelRow th.JIvxJW_stickyCol,.JIvxJW_modelRow td{padding-inline:8px}.JIvxJW_modelTable thead th.JIvxJW_stickyCol,.JIvxJW_modelRow th.JIvxJW_stickyCol{padding-inline-start:14px}.JIvxJW_modelTable thead th:last-child,.JIvxJW_modelRow td:last-child{padding-inline-end:14px}.JIvxJW_modelCell{min-inline-size:124px}.JIvxJW_rankTrack{inline-size:36px}}@container (width<=560px){.JIvxJW_kpis{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:16px}.JIvxJW_kpis>div{padding-inline:14px}.JIvxJW_kpis>div:nth-child(3){border-inline-start:0;padding-inline-start:0}.JIvxJW_quotaRows,.JIvxJW_quotaStandalone .JIvxJW_quotaRows{grid-template-columns:minmax(0,1fr);gap:10px}.JIvxJW_rankTrack{display:none}}@container (width<=420px){.JIvxJW_dashboard{padding-inline:14px}.JIvxJW_dashboard[data-variant=page]{padding-inline:0}.JIvxJW_rangeGroup button{padding-inline:8px}}@media (width<=760px){.JIvxJW_shell[role=dialog]{inset:var(--dsh-frame-overlay-top,0px) 0 0;border-radius:0;flex-shrink:0;width:auto;max-width:none;height:auto;max-height:none;position:fixed}}@media (pointer:coarse){.JIvxJW_iconButton,.JIvxJW_densityButton,.JIvxJW_rangeGroup button,.JIvxJW_segmented button{min-height:44px}.JIvxJW_iconButton{min-width:44px}}");
		var AnalyticsDialog_module_css_default = {
			"amountKpi": "JIvxJW_amountKpi",
			"bandKicker": "JIvxJW_bandKicker",
			"bandKickerLeft": "JIvxJW_bandKickerLeft",
			"bandKickerMono": "JIvxJW_bandKickerMono",
			"bandKickerTitle": "JIvxJW_bandKickerTitle",
			"barStack": "JIvxJW_barStack",
			"brand": "JIvxJW_brand",
			"brandIcon": "JIvxJW_brandIcon",
			"cellPrimary": "JIvxJW_cellPrimary",
			"chart": "JIvxJW_chart",
			"chartBody": "JIvxJW_chartBody",
			"chartScroll": "JIvxJW_chartScroll",
			"chartSubbar": "JIvxJW_chartSubbar",
			"chartSubbarRight": "JIvxJW_chartSubbarRight",
			"chartTooltip": "JIvxJW_chartTooltip",
			"dashboard": "JIvxJW_dashboard",
			"dayBar": "JIvxJW_dayBar",
			"densityButton": "JIvxJW_densityButton",
			"distBar": "JIvxJW_distBar",
			"distChip": "JIvxJW_distChip",
			"distSeg": "JIvxJW_distSeg",
			"distStrip": "JIvxJW_distStrip",
			"distSummary": "JIvxJW_distSummary",
			"drawerInner": "JIvxJW_drawerInner",
			"drawerLabel": "JIvxJW_drawerLabel",
			"drawerRow": "JIvxJW_drawerRow",
			"drawerStat": "JIvxJW_drawerStat",
			"empty": "JIvxJW_empty",
			"footer": "JIvxJW_footer",
			"gridlines": "JIvxJW_gridlines",
			"header": "JIvxJW_header",
			"heading": "JIvxJW_heading",
			"headingTitle": "JIvxJW_headingTitle",
			"iconButton": "JIvxJW_iconButton",
			"kpiUnitPrefix": "JIvxJW_kpiUnitPrefix",
			"kpiUnitSuffix": "JIvxJW_kpiUnitSuffix",
			"kpis": "JIvxJW_kpis",
			"legend": "JIvxJW_legend",
			"legendBtn": "JIvxJW_legendBtn",
			"mixBar": "JIvxJW_mixBar",
			"mixFooter": "JIvxJW_mixFooter",
			"mixItem": "JIvxJW_mixItem",
			"mixLegend": "JIvxJW_mixLegend",
			"mixPct": "JIvxJW_mixPct",
			"mixSeg": "JIvxJW_mixSeg",
			"mixVal": "JIvxJW_mixVal",
			"modelCell": "JIvxJW_modelCell",
			"modelIdentity": "JIvxJW_modelIdentity",
			"modelRow": "JIvxJW_modelRow",
			"modelSwatch": "JIvxJW_modelSwatch",
			"modelTable": "JIvxJW_modelTable",
			"models": "JIvxJW_models",
			"notice": "JIvxJW_notice",
			"overviewBand": "JIvxJW_overviewBand",
			"overviewHistory": "JIvxJW_overviewHistory",
			"overviewQuota": "JIvxJW_overviewQuota",
			"peakDot": "JIvxJW_peakDot",
			"pinnedClear": "JIvxJW_pinnedClear",
			"pinnedPill": "JIvxJW_pinnedPill",
			"pinnedVal": "JIvxJW_pinnedVal",
			"plot": "JIvxJW_plot",
			"quickFilterBtn": "JIvxJW_quickFilterBtn",
			"quotaHead": "JIvxJW_quotaHead",
			"quotaMeta": "JIvxJW_quotaMeta",
			"quotaName": "JIvxJW_quotaName",
			"quotaReset": "JIvxJW_quotaReset",
			"quotaRows": "JIvxJW_quotaRows",
			"quotaScope": "JIvxJW_quotaScope",
			"quotaStandalone": "JIvxJW_quotaStandalone",
			"quotaTitle": "JIvxJW_quotaTitle",
			"quotaUnavailable": "JIvxJW_quotaUnavailable",
			"quotaWindow": "JIvxJW_quotaWindow",
			"rangeGroup": "JIvxJW_rangeGroup",
			"rankTrack": "JIvxJW_rankTrack",
			"rowChevron": "JIvxJW_rowChevron",
			"sectionActions": "JIvxJW_sectionActions",
			"sectionHead": "JIvxJW_sectionHead",
			"sectionMeta": "JIvxJW_sectionMeta",
			"sectionTitleGroup": "JIvxJW_sectionTitleGroup",
			"segmented": "JIvxJW_segmented",
			"shareCell": "JIvxJW_shareCell",
			"sharePct": "JIvxJW_sharePct",
			"shell": "JIvxJW_shell",
			"source": "JIvxJW_source",
			"spin": "JIvxJW_spin",
			"spinner": "JIvxJW_spinner",
			"srOnly": "JIvxJW_srOnly",
			"state": "JIvxJW_state",
			"statusStamp": "JIvxJW_statusStamp",
			"stickyCol": "JIvxJW_stickyCol",
			"tableScroll": "JIvxJW_tableScroll",
			"tableWrap": "JIvxJW_tableWrap",
			"toolbar": "JIvxJW_toolbar",
			"toolbarActions": "JIvxJW_toolbarActions",
			"toolbarLeft": "JIvxJW_toolbarLeft",
			"toolbarRight": "JIvxJW_toolbarRight",
			"trend": "JIvxJW_trend",
			"ttHead": "JIvxJW_ttHead",
			"ttLabel": "JIvxJW_ttLabel",
			"ttRow": "JIvxJW_ttRow",
			"ttRows": "JIvxJW_ttRows",
			"ttSep": "JIvxJW_ttSep",
			"utc": "JIvxJW_utc",
			"xAxis": "JIvxJW_xAxis",
			"yAxis": "JIvxJW_yAxis",
			"zeroDot": "JIvxJW_zeroDot"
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
			const raw = BigInt(value), digits = raw < 10000000n ? 4 : 2;
			const unit = 10n ** BigInt(8 - digits), base = 10n ** BigInt(digits);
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
		function historyCompactParts(value, locale) {
			const parts = getNumberFormat(locale, true).formatToParts(BigInt(value));
			let num = "";
			let unit = "";
			for (const part of parts) if (part.type === "compact") unit += part.value;
			else num += part.value;
			return {
				num,
				unit
			};
		}
		function formatShare(pct) {
			return pct > 0 && pct < .1 ? "<0.1%" : `${pct.toFixed(1)}%`;
		}
		function niceCeilingBigInt(val) {
			if (val <= 0n) return 0n;
			if (val < 12n) return val <= 3n ? 3n : (val + 2n) / 3n * 3n;
			const target = (val * 106n + 99n) / 100n;
			const digits = String(target).length;
			const mag = 10n ** BigInt(digits - 1);
			const scaled10 = (target * 10n + mag - 1n) / mag;
			return ([
				12n,
				15n,
				18n,
				21n,
				24n,
				30n,
				33n,
				36n,
				45n,
				60n,
				75n,
				90n,
				105n,
				120n
			].find((step) => step >= scaled10) ?? (scaled10 + 2n) / 3n * 3n) * mag / 10n;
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
		// src/client/usage/UsagePill.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/usage/UsagePill.module.css", ".W0wN9q_root{min-width:0;font-family:var(--go-font);color:var(--go-text);display:inline-flex;position:relative}.W0wN9q_trigger{box-sizing:border-box;border:1px solid var(--go-border);border-radius:var(--go-radius-pill);background:var(--go-surface);min-width:0;max-width:100%;color:var(--go-text);font:inherit;font-size:var(--go-fs-xs);white-space:nowrap;cursor:pointer;align-items:center;gap:7px;padding:6px 10px;line-height:1.5;display:inline-flex}.W0wN9q_trigger:hover,.W0wN9q_trigger:focus-visible{border-color:color-mix(in srgb, var(--go-accent) 65%, var(--go-border));background:var(--go-surface-2)}.W0wN9q_trigger.W0wN9q_borderless{color:inherit;background:0 0;border-color:#0000;padding:4px 6px}.W0wN9q_trigger.W0wN9q_borderless:hover,.W0wN9q_trigger.W0wN9q_borderless:focus-visible{background:color-mix(in srgb, var(--go-accent) 7%, transparent)}.W0wN9q_trigger[data-pill-style=fill]{position:relative;overflow:hidden}.W0wN9q_trigger[data-pill-style=fill].W0wN9q_borderless{padding:5px 8px}.W0wN9q_trigger[data-pill-style=bars]{padding:5px 10px}.W0wN9q_trigger[data-pill-style=bars].W0wN9q_borderless{padding:4px 7px}.W0wN9q_trigger.W0wN9q_borderless:where([data-monthly-stroke]){padding:6px 10px}.W0wN9q_trigger[data-pill-style=bars].W0wN9q_borderless:where([data-monthly-stroke]){padding:5px 10px}.W0wN9q_trigger:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.W0wN9q_trigger[data-monthly-border],.W0wN9q_trigger[data-monthly-border]:hover,.W0wN9q_trigger[data-monthly-border]:focus-visible{border-color:#0000}.W0wN9q_pillStatus{background:var(--go-success);border-radius:50%;flex:none;width:6px;height:6px}.W0wN9q_pillStatus[data-warning]{background:var(--go-warning)}.W0wN9q_pillStatus[data-level=limited]{background:var(--go-danger);box-shadow:0 0 0 3px color-mix(in srgb, var(--go-danger) 18%, transparent)}.W0wN9q_unit,.W0wN9q_sep{color:var(--go-muted)}.W0wN9q_suffixSep{margin-inline:-4px}.W0wN9q_stale,.W0wN9q_fallback{color:var(--go-warning);font-size:var(--go-fs-2xs)}.W0wN9q_monthAlert{font-family:var(--go-font);font-size:inherit;line-height:inherit;letter-spacing:-.01em;font-variant-numeric:tabular-nums;flex:none;font-weight:500}.W0wN9q_monthAlert[data-level=high]{color:var(--go-warning)}.W0wN9q_monthAlert[data-level=limited]{color:var(--go-danger)}.W0wN9q_accountSep{flex:none}.W0wN9q_account{text-overflow:ellipsis;white-space:nowrap;min-width:0;max-width:80px;color:var(--go-muted);flex:0 100 auto;overflow:hidden}.W0wN9q_valTone[data-level=high]{color:var(--go-warning)}.W0wN9q_valTone[data-level=limited]{color:var(--go-danger)}.W0wN9q_miniProgress{appearance:none;background:var(--go-track);border:0 solid;border-radius:99px;width:100%;min-width:0;height:3px;display:block;overflow:clip}.W0wN9q_miniProgress::-webkit-progress-bar{background:0 0;border-radius:99px}.W0wN9q_miniProgress::-webkit-progress-value{background:var(--go-progress,var(--go-accent));border-radius:99px}.W0wN9q_miniProgress::-moz-progress-bar{background:var(--go-progress,var(--go-accent));border-radius:99px}.W0wN9q_miniProgress.W0wN9q_progressWeekly{--go-progress:var(--go-success)}.W0wN9q_miniProgress.W0wN9q_high{--go-progress:var(--go-warning)}.W0wN9q_miniProgress.W0wN9q_limited{--go-progress:var(--go-danger)}@container (width<=460px){.W0wN9q_stale,.W0wN9q_fallback{display:none}.W0wN9q_trigger[data-fallback]:after{content:\" ↳\";color:var(--go-warning)}}@container (width<=360px){.W0wN9q_unit{display:none}}.W0wN9q_panel{z-index:1200;box-sizing:border-box;border:1px solid var(--go-border);border-radius:var(--go-radius-popover);width:352px;max-width:calc(100vw - 24px);max-height:72vh;color:var(--go-text);font-family:var(--go-font);font-size:var(--go-fs-xs);-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto;box-shadow:var(--go-shadow), var(--go-card-shadow);isolation:isolate;flex-direction:column;line-height:1.45;display:flex;position:fixed;overflow:hidden}.W0wN9q_panel[data-panel-style=tonal]{border-color:var(--go-border-subtle);border-radius:calc(var(--go-radius-popover) + 4px)}.W0wN9q_panel:focus{outline:none}.W0wN9q_panel:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.W0wN9q_material{z-index:-1;border-radius:inherit;background:var(--go-surface);pointer-events:none;position:absolute;inset:0}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_material{background:var(--go-surface-panel)}.W0wN9q_body{box-sizing:border-box;overscroll-behavior:contain;--scrollbar-thumb:var(--go-border-strong);--scrollbar-track:transparent;scrollbar-width:thin;scrollbar-color:var(--scrollbar-thumb) var(--scrollbar-track);flex-direction:column;flex:1;gap:0;min-height:0;padding:0;display:flex;overflow-y:auto}.W0wN9q_body:hover{--scrollbar-thumb:var(--go-muted)}.W0wN9q_panelHead{border-bottom:1px solid var(--go-border-subtle);min-height:44px;color:var(--go-text);flex:none;align-items:center;gap:8px;padding:0 16px;display:flex}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_panelHead{border-bottom:0;min-height:48px;padding:12px 16px 10px}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_panelHead{background:var(--go-surface-sunken)}.W0wN9q_panelHead strong{font-family:var(--go-font);letter-spacing:-.015em;color:var(--go-text);font-size:13.5px;font-weight:500;line-height:20px}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_panelHead strong{letter-spacing:-.015em;font-size:14px;font-weight:600}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_panelHead strong{letter-spacing:-.005em;font-size:13px;font-weight:600}.W0wN9q_back{border-radius:var(--go-radius-small);width:24px;height:26px;color:var(--go-muted);cursor:pointer;background:0 0;border:0;place-items:center;margin-left:-5px;padding:0;display:grid}.W0wN9q_back:hover{color:var(--go-text);background:var(--go-surface-2)}.W0wN9q_icon{flex:none;width:14px;height:14px}.W0wN9q_tick{width:14px;height:14px;color:var(--go-accent);flex:none}.W0wN9q_tickBadge{background:var(--go-accent);width:16px;height:16px;color:var(--go-on-accent);border-radius:999px;flex:none;place-items:center;display:grid}.W0wN9q_tickBadge .W0wN9q_tick{width:11px;height:11px;color:inherit}.W0wN9q_accChip{border:1px solid var(--go-border-subtle);background:var(--go-surface-sunken);min-width:0;max-width:100%;height:28px;color:var(--go-muted);font-family:var(--go-font);font-size:var(--go-fs-xs);text-align:left;cursor:default;border-radius:999px;align-items:center;gap:6px;margin-left:auto;padding:0 7px 0 8px;line-height:1;transition:border-color .12s,background .12s;display:inline-flex}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_accChip{border-radius:var(--go-radius-control);background:var(--go-surface-elevated);box-shadow:inset 0 0 0 1px var(--go-border-subtle);border-color:#0000}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_accChip{border-radius:var(--go-radius-small);background:0 0;border-color:#0000;height:26px;padding:0 7px}button.W0wN9q_accChip{cursor:pointer}button.W0wN9q_accChip:hover:not(:disabled){border-color:var(--go-border-elevated);background:var(--go-surface-2)}.W0wN9q_panel[data-panel-style=tonal] button.W0wN9q_accChip:hover:not(:disabled){background:var(--go-surface-3);border-color:#0000}.W0wN9q_panel[data-panel-style=segmented] button.W0wN9q_accChip:hover:not(:disabled){background:var(--go-accent-soft);border-color:#0000}button.W0wN9q_accChip[aria-expanded=true]{border-color:color-mix(in srgb, var(--go-accent) 65%, var(--go-border));background:var(--go-surface-2)}.W0wN9q_panel[data-panel-style=tonal] button.W0wN9q_accChip[aria-expanded=true]{background:var(--go-accent-soft);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--go-accent) 42%, transparent);border-color:#0000}.W0wN9q_panel[data-panel-style=segmented] button.W0wN9q_accChip[aria-expanded=true]{background:var(--go-accent-soft);border-color:#0000}button.W0wN9q_accChip:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}button.W0wN9q_accChip:disabled{opacity:.5;cursor:default}.W0wN9q_dot{background:var(--go-success);width:6px;height:6px;box-shadow:0 0 0 2px color-mix(in srgb, var(--go-success) 18%, transparent);border-radius:50%;flex:none}.W0wN9q_dot[data-level=high]{background:var(--go-warning);box-shadow:0 0 0 2px color-mix(in srgb, var(--go-warning) 20%, transparent)}.W0wN9q_dot[data-level=limited]{background:var(--go-danger);box-shadow:0 0 0 2px color-mix(in srgb, var(--go-danger) 22%, transparent)}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_dot{background:var(--go-accent);box-shadow:none}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_dot[data-level=high]{background:var(--go-warning)}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_dot[data-level=limited]{background:var(--go-danger)}.W0wN9q_tag{background:color-mix(in srgb, var(--go-text) 6%, transparent);color:var(--go-muted);border-radius:999px;flex:none;padding:2px 5px;font-size:10.5px;line-height:1.1}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_tag,.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_tag{border-radius:var(--go-radius-small);background:var(--go-accent-soft);color:var(--go-accent);font-weight:500}.W0wN9q_accChipName{text-overflow:ellipsis;white-space:nowrap;min-width:0;max-width:104px;color:var(--go-text);font-weight:500;line-height:1.25;overflow:hidden}.W0wN9q_accChip .W0wN9q_icon{width:11px;height:11px;transition:transform .14s}.W0wN9q_accChip[aria-expanded=true] .W0wN9q_icon{transform:rotate(180deg)}.W0wN9q_windows{flex-direction:column;flex:none;padding:4px 16px 6px;display:flex}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_windows{border-radius:var(--go-radius-card);background:var(--go-surface-elevated);box-shadow:inset 0 0 0 1px var(--go-border-subtle);margin:0 12px 8px;padding:0;overflow:hidden}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_windows{gap:14px;padding:12px 16px}.W0wN9q_win{flex-direction:column;gap:7px;padding:11px 0;display:flex}.W0wN9q_panel[data-panel-style=precision] .W0wN9q_win+.W0wN9q_win{border-top:1px solid var(--go-border-subtle)}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_win{gap:8px;padding:10px 14px}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_win+.W0wN9q_win{border-top:1px solid var(--go-border-subtle)}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_win{gap:6px;padding:0}.W0wN9q_meta{justify-content:space-between;align-items:baseline;gap:8px;min-width:0;line-height:17px;display:flex}.W0wN9q_metaLeft{flex:1;align-items:baseline;gap:8px;min-width:0;display:flex}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_metaLeft{gap:6px}.W0wN9q_winLabelRow{flex:none;align-items:center;gap:6px;min-width:0;display:inline-flex}.W0wN9q_winDot{background:var(--go-dot-color,var(--go-accent));border-radius:50%;flex:none;width:6px;height:6px}.W0wN9q_winLabel{color:var(--go-text);flex:none;font-size:12.5px;font-weight:500}.W0wN9q_winReset{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--go-muted);opacity:.82;flex:1;font-size:11.5px;line-height:15px;overflow:hidden}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_winReset{font-size:11px}.W0wN9q_winPercent{text-align:right;min-width:36px;font-family:var(--go-font);letter-spacing:-.02em;font-variant-numeric:tabular-nums;color:var(--go-text);flex:none;justify-content:flex-end;align-items:baseline;font-size:14px;font-weight:600;line-height:1;display:inline-flex}.W0wN9q_winPercentUnit{color:var(--go-muted);margin-left:1px;font-size:11px;font-weight:500}.W0wN9q_winPercent[data-level=high]{color:var(--go-warning)}.W0wN9q_winPercent[data-level=limited]{color:var(--go-danger)}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_winPercent{letter-spacing:-.03em;font-size:16px}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_winPercent{font-family:var(--go-number-font);letter-spacing:0;font-size:12.5px}.W0wN9q_winBadge{background:color-mix(in srgb, var(--go-danger) 15%, transparent);color:var(--go-danger);border-radius:999px;flex:none;padding:1px 5px;font-size:10px;font-weight:500;line-height:1.3}.W0wN9q_trackWrap{border-radius:999px;width:100%;display:block;position:relative}.W0wN9q_panel[data-panel-style=precision] .W0wN9q_trackWrap:after{content:\"\";border-radius:inherit;pointer-events:none;background-image:linear-gradient(to right, transparent calc(25% - .5px), color-mix(in srgb, var(--go-text) 14%, transparent) 25%, transparent calc(25% + .5px)), linear-gradient(to right, transparent calc(50% - .5px), color-mix(in srgb, var(--go-text) 14%, transparent) 50%, transparent calc(50% + .5px)), linear-gradient(to right, transparent calc(75% - .5px), color-mix(in srgb, var(--go-text) 14%, transparent) 75%, transparent calc(75% + .5px));position:absolute;inset:0}.W0wN9q_win progress{appearance:none;background:var(--go-track);border:0 solid;border-radius:99px;width:100%;min-width:0;height:5px;display:block;overflow:clip}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_win progress{height:6px}.W0wN9q_win progress::-webkit-progress-bar{background:0 0;border-radius:99px}.W0wN9q_win progress::-webkit-progress-value{background:var(--go-progress,var(--go-accent));border-radius:99px;transition:inline-size .28s cubic-bezier(.22,1,.36,1)}.W0wN9q_win progress::-moz-progress-bar{background:var(--go-progress,var(--go-accent));border-radius:99px;transition:inline-size .28s cubic-bezier(.22,1,.36,1)}.W0wN9q_panel .W0wN9q_win progress.W0wN9q_high{--go-progress:var(--go-warning)}.W0wN9q_panel .W0wN9q_win progress.W0wN9q_limited{--go-progress:var(--go-danger)}.W0wN9q_progressRolling{--go-progress:color-mix(in srgb, var(--go-text) 72%, var(--go-accent))}.W0wN9q_progressWeekly{--go-progress:var(--go-accent)}.W0wN9q_progressMonthly{--go-progress:color-mix(in srgb, var(--go-muted) 78%, var(--go-accent))}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_progressRolling{--go-progress:color-mix(in srgb, var(--go-accent) 82%, var(--go-surface))}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_progressWeekly{--go-progress:color-mix(in srgb, var(--go-success) 78%, var(--go-surface))}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_progressMonthly{--go-progress:color-mix(in srgb, var(--go-quota-monthly) 78%, var(--go-surface))}.W0wN9q_segBar{grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;gap:3px;width:100%;height:7px;display:grid}.W0wN9q_segCell{background:var(--go-track);border-radius:1.5px;transition:background-color .22s,opacity .22s;display:block}.W0wN9q_segCell[data-active=true]{background:var(--go-accent)}.W0wN9q_segCell[data-level=high][data-active=true]{background:var(--go-warning)}.W0wN9q_segCell[data-level=limited][data-active=true]{background:var(--go-danger)}.W0wN9q_srOnly{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.W0wN9q_limitedText{color:var(--go-danger);font-size:11px;font-weight:500;line-height:14px}.W0wN9q_actions{border-top:1px solid var(--go-border-subtle);background:color-mix(in srgb, var(--go-surface-elevated) 44%, transparent);min-height:40px;color:var(--go-muted);flex-wrap:wrap;flex:none;align-items:center;gap:8px;padding:0 16px;font-size:11.5px;line-height:17px;display:flex}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_actions{background:0 0;border-top:0;min-height:36px;padding:4px 12px 12px}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_actions{background:var(--go-surface-sunken)}.W0wN9q_actions .W0wN9q_hist{border-radius:var(--go-radius-small);height:28px;color:var(--go-text);font-family:var(--go-font);font-size:var(--go-fs-xs);cursor:pointer;background:0 0;border:0;flex:none;align-items:center;gap:6px;margin-left:-6px;padding:0 6px;font-weight:500;line-height:1;display:inline-flex}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_actions .W0wN9q_hist{border-radius:var(--go-radius-control);background:var(--go-surface-elevated);box-shadow:inset 0 0 0 1px var(--go-border-subtle);margin-left:0;padding:0 10px}.W0wN9q_actions .W0wN9q_hist .W0wN9q_icon{width:14px;height:14px;color:var(--go-accent)}.W0wN9q_actions .W0wN9q_hist:hover,.W0wN9q_actions .W0wN9q_hist:active{background:var(--go-surface-2)}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_actions .W0wN9q_hist:hover,.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_actions .W0wN9q_hist:active{background:var(--go-surface-3)}.W0wN9q_actions .W0wN9q_hist:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}.W0wN9q_actions .W0wN9q_updated{text-overflow:ellipsis;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;flex:1 0 auto;overflow:hidden}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_actions .W0wN9q_updated{font-family:var(--go-number-font);font-size:11px}.W0wN9q_actionsSep{background:var(--go-border-subtle);flex:none;width:1px;height:12px}.W0wN9q_actions .W0wN9q_refresh{border-radius:var(--go-radius-small);height:28px;color:var(--go-text);font-family:var(--go-font);cursor:pointer;background:0 0;border:0;flex:none;align-items:center;gap:4px;margin-right:-6px;padding:0 6px;font-size:11.5px;font-weight:500;line-height:1;display:inline-flex}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_actions .W0wN9q_refresh{border-radius:var(--go-radius-control);background:var(--go-accent-soft);color:var(--go-accent);margin-right:0;padding:0 8px}.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_actions .W0wN9q_refresh{color:var(--go-accent)}.W0wN9q_actions .W0wN9q_refresh .W0wN9q_icon{width:12px;height:12px;color:var(--go-muted)}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_actions .W0wN9q_refresh .W0wN9q_icon,.W0wN9q_panel[data-panel-style=segmented] .W0wN9q_actions .W0wN9q_refresh .W0wN9q_icon{color:inherit}.W0wN9q_actions .W0wN9q_refresh:hover:not(:disabled){background:var(--go-surface-2)}.W0wN9q_panel[data-panel-style=tonal] .W0wN9q_actions .W0wN9q_refresh:hover:not(:disabled){background:color-mix(in srgb, var(--go-accent) 20%, var(--go-surface))}.W0wN9q_actions .W0wN9q_refresh:disabled{opacity:.5;cursor:default}.W0wN9q_actions .W0wN9q_refresh:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}.W0wN9q_accountPopover{z-index:1210;box-sizing:border-box;border:1px solid var(--go-border-elevated);border-radius:var(--go-radius-popover);background:var(--go-surface-elevated);width:256px;max-width:calc(100vw - 24px);max-height:60vh;color:var(--go-text);font-family:var(--go-font);font-size:var(--go-fs-xs);box-shadow:var(--go-shadow), var(--go-card-shadow);isolation:isolate;flex-direction:column;line-height:1.45;display:flex;position:fixed;overflow:hidden}.W0wN9q_accountPopover[data-panel-style=tonal]{border-color:var(--go-border-subtle);border-radius:calc(var(--go-radius-popover) + 4px);background:var(--go-surface-panel);width:268px}.W0wN9q_accountPopover[data-panel-style=segmented]{border-color:var(--go-border);background:var(--go-surface);width:248px}.W0wN9q_popoverHead{border-bottom:1px solid var(--go-border-subtle);color:var(--go-muted);flex:none;justify-content:space-between;align-items:center;gap:8px;padding:8px 12px;font-size:11px;display:flex}.W0wN9q_accountPopover[data-panel-style=tonal] .W0wN9q_popoverHead{border-bottom:0;padding:10px 14px 6px;font-weight:500}.W0wN9q_accountPopover[data-panel-style=segmented] .W0wN9q_popoverHead{background:var(--go-surface-sunken);font-weight:500}.W0wN9q_popoverCount{font-variant-numeric:tabular-nums;opacity:.78;flex:none}.W0wN9q_popoverFoot{border-top:1px solid var(--go-border-subtle);color:var(--go-muted);flex:none;padding:6px 12px;font-size:11px;line-height:1.4}.W0wN9q_accountPopover[data-panel-style=tonal] .W0wN9q_popoverFoot{border-top:0;padding:4px 14px 10px}.W0wN9q_accountPopover[data-panel-style=segmented] .W0wN9q_popoverFoot{background:var(--go-surface-sunken)}.W0wN9q_list{overscroll-behavior:contain;flex-direction:column;flex:auto;gap:2px;min-height:0;padding:6px;display:flex;overflow-y:auto}.W0wN9q_accountPopover[data-panel-style=tonal] .W0wN9q_list{gap:6px;padding:2px 8px 6px}.W0wN9q_accountPopover[data-panel-style=segmented] .W0wN9q_list{gap:0;padding:0}.W0wN9q_divider{background:var(--go-border-subtle);height:1px}.W0wN9q_list .W0wN9q_divider{margin:2px 8px}.W0wN9q_accountPopover .W0wN9q_list .W0wN9q_divider{display:none}.W0wN9q_accountPopover[data-panel-style=segmented] .W0wN9q_list .W0wN9q_divider{margin:0;display:block}.W0wN9q_option{border-radius:var(--go-radius-option);width:100%;min-height:44px;color:var(--go-text);font:inherit;text-align:left;cursor:pointer;background:0 0;border:0;align-items:center;gap:9px;padding:7px 10px;line-height:1.3;display:flex;position:relative}.W0wN9q_accountPopover[data-panel-style=tonal] .W0wN9q_option{border-radius:var(--go-radius-card);background:var(--go-surface-elevated);min-height:50px;box-shadow:inset 0 0 0 1px var(--go-border-subtle);padding:8px 10px}.W0wN9q_accountPopover[data-panel-style=segmented] .W0wN9q_option{border-radius:0;min-height:48px;padding:8px 12px}.W0wN9q_option:hover:not(:disabled):not([data-selected]){background:var(--go-surface-2)}.W0wN9q_accountPopover[data-panel-style=tonal] .W0wN9q_option:hover:not(:disabled):not([data-selected]){background:var(--go-surface-3)}.W0wN9q_option[data-selected]{background:color-mix(in srgb, var(--go-accent) 11%, transparent)}.W0wN9q_accountPopover[data-panel-style=precision] .W0wN9q_option[data-selected]:before{content:\"\";background:var(--go-accent);border-radius:999px;width:2.5px;position:absolute;top:8px;bottom:8px;left:0}.W0wN9q_accountPopover[data-panel-style=tonal] .W0wN9q_option[data-selected]{background:var(--go-accent-soft);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--go-accent) 32%, transparent)}.W0wN9q_accountPopover[data-panel-style=segmented] .W0wN9q_option[data-selected]{background:var(--go-accent-soft)}.W0wN9q_option[data-selected]:hover{background:color-mix(in srgb, var(--go-accent) 14%, transparent)}.W0wN9q_option:disabled{opacity:.5;cursor:default}.W0wN9q_option:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:-2px}.W0wN9q_optionAvatar{background:color-mix(in srgb, var(--go-accent) 18%, var(--go-surface-2));width:26px;height:26px;color:var(--go-accent);border-radius:999px;flex:none;place-items:center;font-size:11px;font-weight:600;display:grid}.W0wN9q_optionDot{background:var(--go-success);border-radius:50%;flex:none;width:6px;height:6px}.W0wN9q_optionDot[data-level=high]{background:var(--go-warning)}.W0wN9q_optionDot[data-level=limited]{background:var(--go-danger)}.W0wN9q_accountPopover[data-panel-style=segmented] .W0wN9q_optionDot{background:var(--go-muted);opacity:.45}.W0wN9q_accountPopover[data-panel-style=segmented] .W0wN9q_option[data-selected] .W0wN9q_optionDot{background:var(--go-accent);opacity:1}.W0wN9q_optionMain{flex-direction:column;flex:1;gap:3px;min-width:0;display:flex}.W0wN9q_optionName{text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:var(--go-fs-xs);color:var(--go-text);overflow:hidden}.W0wN9q_optionQuota{font-family:var(--go-font);font-variant-numeric:tabular-nums;color:var(--go-muted);white-space:nowrap;flex:none;align-items:center;gap:8px;font-size:11px;display:inline-flex}.W0wN9q_accountPopover[data-panel-style=segmented] .W0wN9q_optionQuota{font-family:var(--go-number-font);gap:6px}.W0wN9q_optionQuota[data-level=high]{color:var(--go-warning)}.W0wN9q_optionQuota[data-level=limited]{color:var(--go-danger);font-weight:500}.W0wN9q_optionMiniItem{align-items:center;gap:4px;display:inline-flex}.W0wN9q_optionMiniTrack{background:var(--go-track);border-radius:999px;width:26px;height:3px;display:inline-block;overflow:hidden}.W0wN9q_optionMiniFill{background:var(--go-accent);border-radius:999px;height:100%;display:block}.W0wN9q_optionMiniFill[data-role=weekly]{background:color-mix(in srgb, var(--go-success) 82%, var(--go-surface))}.W0wN9q_optionMiniFill[data-level=high]{background:var(--go-warning)}.W0wN9q_optionMiniFill[data-level=limited]{background:var(--go-danger)}.W0wN9q_optionQuotaSep{opacity:.45}.W0wN9q_optionQuotaFailed{color:var(--go-muted);opacity:.75;white-space:nowrap;flex:none;font-size:11px}.W0wN9q_option[data-selected] .W0wN9q_optionName{font-weight:600}.W0wN9q_optionCheckSlot{flex:none;place-items:center;width:16px;display:grid}.W0wN9q_hint{color:var(--go-muted);font-size:var(--go-fs-xs);margin:10px 16px 12px;line-height:18px}.W0wN9q_warning{border-left:2px solid var(--go-warning);border-radius:0 var(--go-radius-small) var(--go-radius-small) 0;background:color-mix(in srgb, var(--go-warning) 7%, transparent);color:var(--go-text);font-size:var(--go-fs-xs);overflow-wrap:anywhere;margin:8px 16px;padding:8px 10px;line-height:1.6}.W0wN9q_accountPopover .W0wN9q_warning{margin:4px 8px 6px}.W0wN9q_warning p{margin:4px 0 0}.W0wN9q_modeActions{flex-wrap:wrap;gap:8px;margin:0 16px 10px;display:flex}.W0wN9q_modeActions button{border:1px solid var(--go-border);border-radius:var(--go-radius-small);font:inherit;font-size:var(--go-fs-xs);color:var(--go-text);background:var(--go-surface);cursor:pointer;padding:5px 10px}.W0wN9q_modeActions button:hover:not(:disabled){color:var(--go-accent);border-color:var(--go-accent)}.W0wN9q_modeActions button:disabled{opacity:.5;cursor:default}.W0wN9q_retry{border:1px solid var(--go-border);border-radius:var(--go-radius-small);color:var(--go-accent);font:inherit;font-size:var(--go-fs-xs);cursor:pointer;background:0 0;align-self:flex-start;margin:0 16px 10px;padding:4px 10px}.W0wN9q_retry:disabled{opacity:.5;cursor:default}.W0wN9q_retry:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:-2px}.W0wN9q_fullReading{display:contents}.W0wN9q_compactIcon{display:none}.W0wN9q_trigger[data-stale] .W0wN9q_compactIcon,.W0wN9q_trigger[data-fallback] .W0wN9q_compactIcon,.W0wN9q_compactIcon[data-level=high]{color:var(--go-warning)}.W0wN9q_trigger .W0wN9q_compactIcon[data-level=limited]{color:var(--go-danger)}@container (width<=960px){.W0wN9q_root .W0wN9q_account,.W0wN9q_root .W0wN9q_accountSep,.W0wN9q_root .W0wN9q_suffixSep{display:none}.W0wN9q_root .W0wN9q_monthAlert,.W0wN9q_root .W0wN9q_stale,.W0wN9q_root .W0wN9q_fallback{font-size:0}.W0wN9q_root .W0wN9q_monthAlert:after{content:\"!\";font-size:12px}.W0wN9q_root .W0wN9q_stale:after{content:\"*\";font-size:12px}.W0wN9q_root .W0wN9q_fallback:after{content:\"↳\";font-size:12px}}@container (width<=760px){.W0wN9q_root .W0wN9q_unit{display:none}.W0wN9q_root .W0wN9q_trigger[data-pill-style]{gap:4px;padding-inline:5px}}@container (width<=543px){[data-composer-card] .W0wN9q_root .W0wN9q_trigger[data-pill-style]{justify-content:center;width:28px;height:28px;padding:0}[data-composer-card] .W0wN9q_trigger[data-fallback]:after{content:none}[data-composer-card] .W0wN9q_fullReading{display:none}[data-composer-card] .W0wN9q_compactIcon{display:inline-flex}}");
		var UsagePill_module_css_default = {
			"accChip": "W0wN9q_accChip",
			"accChipName": "W0wN9q_accChipName",
			"account": "W0wN9q_account",
			"accountPopover": "W0wN9q_accountPopover",
			"accountSep": "W0wN9q_accountSep",
			"actions": "W0wN9q_actions",
			"actionsSep": "W0wN9q_actionsSep",
			"back": "W0wN9q_back",
			"body": "W0wN9q_body",
			"borderless": "W0wN9q_borderless",
			"compactIcon": "W0wN9q_compactIcon",
			"divider": "W0wN9q_divider",
			"dot": "W0wN9q_dot",
			"fallback": "W0wN9q_fallback",
			"fullReading": "W0wN9q_fullReading",
			"high": "W0wN9q_high",
			"hint": "W0wN9q_hint",
			"hist": "W0wN9q_hist",
			"icon": "W0wN9q_icon",
			"limited": "W0wN9q_limited",
			"limitedText": "W0wN9q_limitedText",
			"list": "W0wN9q_list",
			"material": "W0wN9q_material",
			"meta": "W0wN9q_meta",
			"metaLeft": "W0wN9q_metaLeft",
			"miniProgress": "W0wN9q_miniProgress",
			"modeActions": "W0wN9q_modeActions",
			"monthAlert": "W0wN9q_monthAlert",
			"option": "W0wN9q_option",
			"optionAvatar": "W0wN9q_optionAvatar",
			"optionCheckSlot": "W0wN9q_optionCheckSlot",
			"optionDot": "W0wN9q_optionDot",
			"optionMain": "W0wN9q_optionMain",
			"optionMiniFill": "W0wN9q_optionMiniFill",
			"optionMiniItem": "W0wN9q_optionMiniItem",
			"optionMiniTrack": "W0wN9q_optionMiniTrack",
			"optionName": "W0wN9q_optionName",
			"optionQuota": "W0wN9q_optionQuota",
			"optionQuotaFailed": "W0wN9q_optionQuotaFailed",
			"optionQuotaSep": "W0wN9q_optionQuotaSep",
			"panel": "W0wN9q_panel",
			"panelHead": "W0wN9q_panelHead",
			"pillStatus": "W0wN9q_pillStatus",
			"popoverCount": "W0wN9q_popoverCount",
			"popoverFoot": "W0wN9q_popoverFoot",
			"popoverHead": "W0wN9q_popoverHead",
			"progressMonthly": "W0wN9q_progressMonthly",
			"progressRolling": "W0wN9q_progressRolling",
			"progressWeekly": "W0wN9q_progressWeekly",
			"refresh": "W0wN9q_refresh",
			"retry": "W0wN9q_retry",
			"root": "W0wN9q_root",
			"segBar": "W0wN9q_segBar",
			"segCell": "W0wN9q_segCell",
			"sep": "W0wN9q_sep",
			"srOnly": "W0wN9q_srOnly",
			"stale": "W0wN9q_stale",
			"suffixSep": "W0wN9q_suffixSep",
			"tag": "W0wN9q_tag",
			"tick": "W0wN9q_tick",
			"tickBadge": "W0wN9q_tickBadge",
			"trackWrap": "W0wN9q_trackWrap",
			"trigger": "W0wN9q_trigger",
			"unit": "W0wN9q_unit",
			"updated": "W0wN9q_updated",
			"valTone": "W0wN9q_valTone",
			"warning": "W0wN9q_warning",
			"win": "W0wN9q_win",
			"winBadge": "W0wN9q_winBadge",
			"winDot": "W0wN9q_winDot",
			"winLabel": "W0wN9q_winLabel",
			"winLabelRow": "W0wN9q_winLabelRow",
			"winPercent": "W0wN9q_winPercent",
			"winPercentUnit": "W0wN9q_winPercentUnit",
			"winReset": "W0wN9q_winReset",
			"windows": "W0wN9q_windows"
		};
		// src/client/usage/usage-shared.tsx
		const unchanged = () => 0;
		const noSubscription$2 = () => () => {};
		function useSettingsSnapshot(settings) {
			const read = (0, react.useCallback)(() => settings.getSnapshot(), [settings]);
			const subscribe = (0, react.useCallback)((listener) => settings.subscribe(listener), [settings]);
			return (0, react.useSyncExternalStore)(subscribe, read, read);
		}
		function useUsageSnapshot(store, ref) {
			const read = (0, react.useCallback)(() => store?.getSnapshot(ref), [store, ref]);
			return (0, react.useSyncExternalStore)(store?.subscribe ?? noSubscription$2, read, read);
		}
		function useUsageRevision(store) {
			const read = store?.getRevision ?? unchanged;
			return (0, react.useSyncExternalStore)(store?.subscribe ?? noSubscription$2, read, read);
		}
		const credentialRefreshTimeoutMs = 15e3;
		const credentialTimedOut = Symbol("sidebar-credential-timeout");
		function candidateRefsOf(accounts) {
			return [...new Set(accounts.map((account) => account.apiKeyEnv))];
		}
		function useSidebarCredentials(active, accounts, credentialRevision, describe, retryToken) {
			const refsKey = candidateRefsOf(accounts).sort().join("\n");
			const key = JSON.stringify([
				active,
				refsKey,
				credentialRevision,
				retryToken
			]);
			const [snapshot, setSnapshot] = (0, react.useState)();
			const generation = (0, react.useRef)(0);
			(0, react.useEffect)(() => {
				const setState = (state) => setSnapshot({
					key,
					state
				});
				const generationId = ++generation.current;
				const refs = refsKey.length === 0 ? [] : refsKey.split("\n");
				if (!active) {
					setState({ status: "idle" });
					return;
				}
				if (refs.length === 0) {
					setState({ status: "unconfigured" });
					return;
				}
				if (describe === void 0) {
					setState({
						status: "ready",
						configured: refs
					});
					return;
				}
				setState({ status: "loading" });
				let timer;
				const timeout = new Promise((_, reject) => {
					timer = setTimeout(() => {
						reject(credentialTimedOut);
					}, credentialRefreshTimeoutMs);
				});
				Promise.race([describe(refs), timeout]).then((value) => {
					if (generation.current !== generationId) return;
					const configured = refs.filter((ref) => value[ref]?.configured === true);
					setState(configured.length > 0 ? {
						status: "ready",
						configured
					} : { status: "unconfigured" });
				}, () => {
					if (generation.current === generationId) setState({ status: "failed" });
				}).finally(() => {
					if (timer !== void 0) clearTimeout(timer);
				});
				return () => {
					if (generation.current === generationId) generation.current++;
					if (timer !== void 0) clearTimeout(timer);
				};
			}, [
				active,
				refsKey,
				key,
				describe
			]);
			return snapshot?.key === key ? snapshot.state : { status: active ? "loading" : "idle" };
		}
		function useQuotaPolling(store, ref, retainPreviousOnError) {
			const snapshot = useUsageSnapshot(store, ref);
			const revision = useUsageRevision(store);
			const read = (0, react.useCallback)((force) => {
				if (ref === "" || document.visibilityState === "hidden" && !force) return;
				(ref ? store.readAccount(ref, force) : store.readActive(force)).catch(() => {});
			}, [store, ref]);
			(0, react.useEffect)(() => {
				const run = () => read(false);
				run();
				const timer = setInterval(run, 6e4);
				document.addEventListener("visibilitychange", run);
				return () => {
					clearInterval(timer);
					document.removeEventListener("visibilitychange", run);
				};
			}, [read, revision]);
			const current = snapshot.failure && !retainPreviousOnError ? void 0 : snapshot.reading;
			return {
				current,
				usage: current?.usage,
				failure: snapshot.failure,
				stale: snapshot.stale,
				refreshing: snapshot.refreshing,
				refresh: () => read(true)
			};
		}
		function panelDateTime(value, locale) {
			return formatDateTime(value, locale, {
				year: "numeric",
				month: "numeric",
				day: "numeric",
				hour: "2-digit",
				minute: "2-digit"
			});
		}
		function panelClock(value, locale) {
			return formatDateTime(value, locale, {
				hour: "2-digit",
				minute: "2-digit"
			});
		}
		function resetCountdown(resetsAt, t, compact = false) {
			const { unit, value } = resetInterval(resetsAt, Date.now());
			switch (unit) {
				case "unknown": return t(compact ? "usageResetCompactUnknown" : "usageResetUnknown");
				case "due": return t(compact ? "usageResetCompactDue" : "usageResetDue");
				case "minutes": return t(compact ? "usageResetCompactMinutes" : "usageResetMinutes", { minutes: value });
				case "hours": return t(compact ? "usageResetCompactHours" : "usageResetHours", { hours: value });
				case "days": return t(compact ? "usageResetCompactDays" : "usageResetDays", { days: value });
			}
		}
		function quotaLevel(window) {
			const tone = windowTone(window);
			return tone === "normal" ? "ok" : tone;
		}
		function usageLevel(window) {
			const tone = windowTone(window);
			return tone === "limited" ? UsagePill_module_css_default.limited : tone === "high" ? UsagePill_module_css_default.high : void 0;
		}
		function formatTranslated(t, key, params) {
			let text = t(key, params);
			for (const [name, value] of Object.entries(params)) text = text.replaceAll(`{${name}}`, String(value));
			return text;
		}
		function iconClass(extra) {
			return extra ? `${UsagePill_module_css_default.icon} ${extra}` : UsagePill_module_css_default.icon;
		}
		function ChevronLeft({ className } = {}) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: iconClass(className),
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M10 4 6 8l4 4" })
			});
		}
		function ReturnIcon({ className } = {}) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				className: iconClass(className),
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13 4.5v3A2.5 2.5 0 0 1 10.5 10H4.5" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m7 6.5-3 3.5 3 3.5" })]
			});
		}
		function ChevronRight$1({ className } = {}) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: iconClass(className),
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6 4l4 4-4 4" })
			});
		}
		function ChevronDown$4({ className } = {}) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: iconClass(className),
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 6l4 4 4-4" })
			});
		}
		function ChartIcon({ className } = {}) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: iconClass(className),
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.5 13.5h11M4.5 11V8M8 11V4M11.5 11V6" })
			});
		}
		function Tick({ className } = {}) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: className ? `${UsagePill_module_css_default.tick} ${className}` : UsagePill_module_css_default.tick,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.8",
				strokeLinecap: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3.5 8.5 6.5 11.5 12.5 4.5" })
			});
		}
		function RefreshIcon$1({ className } = {}) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				className: iconClass(className),
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13 7.5A5 5 0 1 1 11.2 4" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13 3v3.5H9.5" })]
			});
		}
		function FloatIcon({ className } = {}) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				className: iconClass(className),
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "2.5",
					y: "2.5",
					width: "7",
					height: "7",
					rx: "1"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6.5 13.5h6a1 1 0 0 0 1-1v-6" })]
			});
		}
		function DockIcon({ className } = {}) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				className: iconClass(className),
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "2.5",
					y: "2.5",
					width: "11",
					height: "11",
					rx: "1.5"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.5 10.5h11M6 6l2 2 2-2" })]
			});
		}
		function CollapseIcon({ className } = {}) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: iconClass(className),
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 10 8 6l4 4" })
			});
		}
		// src/client/usage/analytics-data.ts
		const TOKEN_PARTS = [
			"inputTokens",
			"outputTokens",
			"cacheWriteTokens",
			"cacheReadTokens"
		];
		const TOKEN_PART_LABELS = {
			inputTokens: "analyticsInput",
			outputTokens: "analyticsOutput",
			cacheWriteTokens: "analyticsCacheWrite",
			cacheReadTokens: "analyticsCacheRead"
		};
		function errorDetails(error) {
			return error && typeof error === "object" && "code" in error && error.code === "opencode-go/analytics-unavailable" && "details" in error && error.details && typeof error.details === "object" ? error.details : {};
		}
		function errorText(error, t) {
			const reason = errorDetails(error).reason;
			if (reason === "permission-denied") return t("analyticsPermission");
			if (reason === "missing-credential" || reason === "credential-unavailable" || reason === "unknown-account") return t("analyticsCredentials");
			if (reason === "unsupported-gateway") return t("analyticsUnsupported");
			if (reason === "invalid-response") return t("analyticsInvalid");
			return t("analyticsFailed");
		}
		const noAvailabilitySubscription = () => () => {};
		const available = () => true;
		function useAnalyticsReady(store) {
			const read = store?.getSnapshot ?? available;
			return (0, react.useSyncExternalStore)(store?.subscribe ?? noAvailabilitySubscription, read, read);
		}
		function useAnalyticsData(props) {
			const { activeRef, accounts, readAnalytics, usageStore } = props;
			const ready = useAnalyticsReady(props.analyticsReady);
			const [selection, setSelection] = (0, react.useState)(() => ({
				ref: activeRef,
				allowDisabled: false
			}));
			const enabled = accounts.filter((a) => a.enabled !== false);
			const preferredRef = enabled.find((a) => a.apiKeyEnv === activeRef)?.apiKeyEnv ?? enabled[0]?.apiKeyEnv ?? accounts.find((a) => a.apiKeyEnv === activeRef)?.apiKeyEnv ?? accounts[0]?.apiKeyEnv ?? "";
			const chosen = accounts.find((a) => a.apiKeyEnv === selection.ref);
			const account = chosen && (chosen.enabled !== false || selection.allowDisabled || enabled.length === 0) ? chosen : accounts.find((a) => a.apiKeyEnv === preferredRef);
			const accountRef = account?.apiKeyEnv ?? "";
			const accountName = account?.name || props.t("accountDefault");
			const accountEnabled = account?.enabled !== false;
			const setSelected = (nextRef) => {
				const target = accounts.find((a) => a.apiKeyEnv === nextRef);
				setSelection({
					ref: nextRef,
					allowDisabled: target?.enabled === false
				});
			};
			const [range, setRange] = (0, react.useState)("30d");
			const [revision, setRevision] = (0, react.useState)(0);
			const [snapshot, setSnapshot] = (0, react.useState)(null);
			const [failure, setFailure] = (0, react.useState)(null);
			const [loading, setLoading] = (0, react.useState)(false);
			const quota = useUsageSnapshot(usageStore, accountRef);
			const identity = useUsageRevision(usageStore);
			const force = (0, react.useRef)(false);
			const reader = (0, react.useRef)(readAnalytics);
			reader.current = readAnalytics;
			const key = JSON.stringify([
				identity,
				accountRef,
				range
			]);
			const report = snapshot?.key === key ? snapshot.value : null;
			const error = failure?.key === key ? failure.error : null;
			(0, react.useEffect)(() => {
				if (!accountRef || !ready) {
					setLoading(false);
					setSnapshot(null);
					setFailure(null);
					return;
				}
				const controller = new AbortController();
				const query = {
					accountRef,
					range,
					includeDays: true,
					...force.current ? { refresh: true } : {}
				};
				force.current = false;
				setLoading(true);
				setFailure(null);
				reader.current(query, controller.signal).then((next) => {
					if (controller.signal.aborted) return;
					if (next.accountRef !== accountRef || next.period !== range) throw new Error("History identity mismatch");
					setSnapshot({
						key,
						value: next
					});
				}).catch((reason) => {
					if (controller.signal.aborted) return;
					const details = errorDetails(reason);
					setSnapshot((previous) => details.retryable === true && details.retainPrevious === true && previous?.key === key && previous.value.source === details.source ? previous : null);
					setFailure({
						key,
						error: reason
					});
				}).finally(() => {
					if (!controller.signal.aborted) setLoading(false);
				});
				return () => controller.abort();
			}, [
				accountRef,
				range,
				revision,
				key,
				ready
			]);
			(0, react.useEffect)(() => {
				if (accountRef && accountEnabled && ready) usageStore?.readAccount(accountRef).catch(() => {});
			}, [
				accountRef,
				accountEnabled,
				identity,
				usageStore,
				ready
			]);
			const refresh = () => {
				force.current = true;
				setRevision((value) => value + 1);
				if (accountRef && accountEnabled) usageStore?.readAccount(accountRef, true).catch(() => {});
			};
			return {
				accountRef,
				accountName,
				accountEnabled,
				setSelected,
				range,
				setRange,
				ready,
				key,
				report,
				error,
				quota,
				loading,
				refresh
			};
		}
		// src/client/usage/AnalyticsIcons.tsx
		function AnalyticsIcon({ name }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 20 20",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: name === "close" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m5 5 10 10M15 5 5 15" }) : name === "refresh" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M16.5 9A6.5 6.5 0 1 1 14 4.8" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M16.5 3v4h-4" })] }) : name === "chevronDown" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m6 8 4 4 4-4" }) : name === "chevronRight" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m8 6 4 4-4 4" }) : name === "filter" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3 5h14M6 10h8M8.5 15h3" }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3 3v14h14M6 13V9m4 4V5m4 8V7" })
			});
		}
		// src/client/AccountSelect.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/AccountSelect.module.css", ".fmVoXG_root{box-sizing:border-box;border:1px solid var(--go-border);border-radius:var(--go-radius-control);background:var(--go-surface);height:32px;color:var(--go-text);font-family:var(--go-font);align-items:center;gap:8px;min-width:0;padding-inline:10px 8px;transition:border-color .12s;display:inline-flex;position:relative}.fmVoXG_root[data-size=sm]{gap:7px;height:28px;padding-inline:9px 7px}.fmVoXG_root:hover:not(:has(select:disabled)){border-color:var(--go-border-strong)}.fmVoXG_root:has(select:disabled){opacity:.55}.fmVoXG_label{color:var(--go-muted);font-size:var(--go-fs-2xs);user-select:none;flex:none}.fmVoXG_sep{background:var(--go-border);flex:none;block-size:12px;inline-size:1px}.fmVoXG_root select{box-sizing:border-box;-webkit-appearance:none;-moz-appearance:none;appearance:none;color:var(--go-text);font:inherit;font-size:var(--go-fs-xs);text-overflow:ellipsis;white-space:nowrap;cursor:pointer;background:0 0;border:0;outline:none;min-width:80px;max-width:210px;height:100%;padding-block:0;padding-inline:0 22px;font-weight:500;overflow:hidden}.fmVoXG_root[data-size=sm] select{min-width:68px;max-width:170px;padding-inline:0 20px}.fmVoXG_root select:disabled{cursor:default}.fmVoXG_root select::-ms-expand{display:none}.fmVoXG_root select::picker-icon{display:none}.fmVoXG_root select option{background:var(--go-surface-2);color:var(--go-text)}.fmVoXG_root:has(select:focus-visible){outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}@supports (appearance:base-select){.fmVoXG_root select,.fmVoXG_root select::picker(select){appearance:base-select}.fmVoXG_root select{align-items:center;display:inline-flex}.fmVoXG_root select::picker-icon{display:none}.fmVoXG_root select::picker(select){border:1px solid var(--go-border);border-radius:var(--go-radius-control);background:var(--go-surface-elevated);color:var(--go-text);box-shadow:var(--go-shadow);margin-block-start:6px;padding:4px}.fmVoXG_root select option{border-radius:var(--go-radius-small);color:var(--go-text);cursor:pointer;background:0 0;gap:8px;padding:6px 10px}.fmVoXG_root select option:hover{background:var(--go-surface-2)}.fmVoXG_root select option:checked{background:color-mix(in srgb, var(--go-accent) 12%, transparent);font-weight:500}.fmVoXG_root select option::checkmark{color:var(--go-accent)}}.fmVoXG_chevron{pointer-events:none;color:var(--go-muted);place-items:center;display:inline-grid;position:absolute;inset-inline-end:7px}.fmVoXG_chevron svg{width:14px;height:14px}.fmVoXG_root[data-size=sm] .fmVoXG_chevron{inset-inline-end:6px}.fmVoXG_root[data-size=sm] .fmVoXG_chevron svg{width:13px;height:13px}@container (width<=760px){.fmVoXG_root[data-size=md] .fmVoXG_label,.fmVoXG_root[data-size=md] .fmVoXG_sep{display:none}}@container (width<=480px){.fmVoXG_root[data-size=sm] .fmVoXG_label,.fmVoXG_root[data-size=sm] .fmVoXG_sep{display:none}}@media (pointer:coarse){.fmVoXG_root{min-height:44px}}@media (prefers-reduced-motion:reduce){.fmVoXG_root{transition:none}}");
		var AccountSelect_module_css_default = {
			"chevron": "fmVoXG_chevron",
			"label": "fmVoXG_label",
			"root": "fmVoXG_root",
			"sep": "fmVoXG_sep"
		};
		// src/client/AccountSelect.tsx
		function AccountSelect({ accounts, value, onChange, label, ariaLabel, defaultName, disabledLabel, size = "md", disabled = false }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
				className: AccountSelect_module_css_default.root,
				"data-size": size,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: AccountSelect_module_css_default.label,
						"aria-hidden": "true",
						children: label
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: AccountSelect_module_css_default.sep,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
						"aria-label": ariaLabel,
						value,
						onChange: (event) => {
							onChange(event.target.value);
						},
						disabled: disabled || !accounts.length,
						children: accounts.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: entry.apiKeyEnv,
							children: entry.enabled === false ? `${entry.name || defaultName} (${disabledLabel})` : entry.name || defaultName
						}, entry.id ?? entry.apiKeyEnv))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: AccountSelect_module_css_default.chevron,
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
							viewBox: "0 0 16 16",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.5",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4.25 6.25 8 10l3.75-3.75" })
						})
					})
				]
			});
		}
		// src/client/usage/AnalyticsSummary.tsx
		const RANGE_SUMMARY_LABELS = {
			today: "analyticsRangeSummary_today",
			"7d": "analyticsRangeSummary_7d",
			"30d": "analyticsRangeSummary_30d",
			"90d": "analyticsRangeSummary_90d"
		};
		function translateParam$1(t, key, params) {
			return formatTranslated((k, p) => t(k, p), key, params);
		}
		function OverviewBand({ report, range, quota, quotaFailed, showQuotaSlot, accountName, t, locale }) {
			const c = report.totals;
			const byDay = report.byDay ?? [];
			const days = byDay.length > 0 ? byDay.length : report.period === "today" ? 1 : Number(report.period.slice(0, -1));
			const activeDays = byDay.filter((d) => d.requests !== "0").length;
			const totalTokens = BigInt(c.tokens);
			const nonCache = BigInt(c.inputTokens) + BigInt(c.outputTokens);
			const dateRangeText = byDay.length > 1 ? `${dayText(byDay[0].day, locale)} – ${dayText(byDay.at(-1).day, locale)}` : byDay[0] ? dayText(byDay[0].day, locale) : "";
			const activeDaysText = byDay.length > 1 ? translateParam$1(t, "analyticsActiveDaysRatio", {
				active: activeDays,
				total: byDay.length
			}) : c.requests === "0" ? t("analyticsNoActivityToday") : t("analyticsActiveToday");
			const compactTok = historyCompactParts(c.tokens, locale);
			const moneyParts = historyMoneyParts(c.costMicroCents, locale);
			const mixParts = TOKEN_PARTS.map((part) => {
				const val = BigInt(c[part]);
				return {
					part,
					value: c[part],
					pct: percentOf(val, totalTokens)
				};
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: AnalyticsDialog_module_css_default.overviewBand,
				"data-solo": !showQuotaSlot ? "true" : void 0,
				"aria-label": t("analyticsSubtitle"),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: AnalyticsDialog_module_css_default.overviewHistory,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.bandKicker,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: AnalyticsDialog_module_css_default.bandKickerLeft,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: AnalyticsDialog_module_css_default.bandKickerTitle,
									children: t(RANGE_SUMMARY_LABELS[range])
								}), dateRangeText ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: AnalyticsDialog_module_css_default.bandKickerMono,
									children: dateRangeText
								}) : null]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: AnalyticsDialog_module_css_default.bandKickerMono,
								children: activeDaysText
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.kpis,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: AnalyticsDialog_module_css_default.amountKpi,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsSpend") }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: moneyParts.map((part, index) => part.type === "currency" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: AnalyticsDialog_module_css_default.kpiUnitPrefix,
											children: part.value
										}, index) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react.Fragment, { children: part.value }, index)) }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: days > 1 ? `${t("analyticsDailyAverage")} ${historyMoney(String(BigInt(c.costMicroCents) / BigInt(days)), locale)}` : `${report.byModel.length} ${t(report.byModel.length === 1 ? "analyticsModelOne" : "analyticsModels")}` })
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsTotalTokens") }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", {
										title: historyNumber(c.tokens, locale),
										children: [compactTok.num, compactTok.unit ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: AnalyticsDialog_module_css_default.kpiUnitSuffix,
											children: compactTok.unit
										}) : null]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: days > 1 ? `${t("analyticsDailyAverage")} ${historyNumber(String(totalTokens / BigInt(days)), locale, true)}` : `${t("analyticsNonCache")} ${historyNumber(String(nonCache), locale, true)}` })
								] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsRequests") }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: historyNumber(c.requests, locale) }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: days > 1 ? (() => {
										const total = BigInt(c.requests);
										const avg = total > 0n && total < BigInt(days) ? (Number(total) / days).toFixed(1) : historyNumber(String(total / BigInt(days)), locale);
										return `${t("analyticsDailyAverage")} ${avg}`;
									})() : `${t("analyticsAvgPerReq")} ${historyNumber(String(BigInt(c.requests) > 0n ? totalTokens / BigInt(c.requests) : 0n), locale, true)}` })
								] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsCacheHit") }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: cacheHitRateOf(c).toFixed(1) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("em", { children: "%" })] }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [
										t("analyticsCacheRead"),
										" ",
										historyNumber(c.cacheReadTokens, locale, true)
									] })
								] })
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.mixFooter,
							"aria-label": t("analyticsTokenMix"),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: AnalyticsDialog_module_css_default.mixBar,
								"aria-hidden": "true",
								children: mixParts.map(({ part, pct }) => pct > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: AnalyticsDialog_module_css_default.mixSeg,
									"data-part": part,
									style: { flex: `${Math.max(.8, pct)} 0 0` }
								}, part) : null)
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: AnalyticsDialog_module_css_default.mixLegend,
								children: mixParts.map(({ part, value, pct }) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: AnalyticsDialog_module_css_default.mixItem,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { "data-part": part }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(TOKEN_PART_LABELS[part]) }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", {
											className: AnalyticsDialog_module_css_default.mixVal,
											children: historyNumber(value, locale, true)
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: AnalyticsDialog_module_css_default.mixPct,
											children: formatShare(pct)
										})
									]
								}, part))
							})]
						})
					]
				}), showQuotaSlot ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("aside", {
					className: AnalyticsDialog_module_css_default.overviewQuota,
					"aria-label": t("analyticsQuota"),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuotaPanel, {
						quota,
						quotaFailed,
						accountName,
						t,
						locale
					})
				}) : null]
			});
		}
		function QuotaPanel({ quota, quotaFailed, accountName, t, locale }) {
			const dateTimeOpts = {
				year: "numeric",
				month: "numeric",
				day: "numeric",
				hour: "numeric",
				minute: "numeric",
				second: "numeric"
			};
			const formatReset = (resetsAt) => resetCountdown(resetsAt, (k, p) => p ? translateParam$1(t, k, p) : t(k));
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: AnalyticsDialog_module_css_default.quotaHead,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: AnalyticsDialog_module_css_default.quotaTitle,
					children: t("analyticsQuota")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: AnalyticsDialog_module_css_default.quotaScope,
					title: accountName,
					children: accountName
				})]
			}), quota === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: AnalyticsDialog_module_css_default.quotaUnavailable,
				children: quotaFailed ? t("analyticsQuotaFailed") : ""
			}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: AnalyticsDialog_module_css_default.quotaRows,
				children: USAGE_WINDOWS.map((winKey) => {
					const item = quota[winKey];
					const date = new Date(item.resetsAt);
					const localTime = formatDateTime(date, locale, dateTimeOpts);
					const utcTime = formatDateTime(date, locale, {
						...dateTimeOpts,
						timeZone: "UTC"
					});
					const tooltip = localTime === utcTime ? `${t("usageResets")} ${utcTime} UTC` : `${t("usageResets")} ${localTime} (${utcTime} UTC)`;
					const label = t(`usage_${winKey}`);
					const resetLabel = item.percent === 0 && item.status === "ok" ? t("analyticsQuotaIdle") : formatReset(item.resetsAt);
					return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.quotaWindow,
						"data-tier": winKey,
						"data-level": quotaLevel(item),
						title: tooltip,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.quotaMeta,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: AnalyticsDialog_module_css_default.quotaName,
									children: label
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: AnalyticsDialog_module_css_default.quotaReset,
									children: resetLabel
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: [item.percent, "%"] })
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
							max: 100,
							value: item.percent,
							"aria-label": label
						})]
					}, winKey);
				})
			})] });
		}
		// src/client/usage/AnalyticsTrend.tsx
		function dayAxisText(day, dense, locale) {
			return dense ? formatDateTime(day + "T00:00:00Z", locale, {
				month: "numeric",
				day: "numeric",
				timeZone: "UTC"
			}) : dayText(day, locale);
		}
		function translateParam(t, key, params) {
			return formatTranslated((k, p) => t(k, p), key, params);
		}
		function AnalyticsTrend({ days, t, locale }) {
			const [mode, setMode] = (0, react.useState)("tokens");
			const [active, setActive] = (0, react.useState)(null);
			const [pinned, setPinned] = (0, react.useState)(null);
			const [hiddenParts, setHiddenParts] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const [tooltipLeft, setTooltipLeft] = (0, react.useState)(16);
			const buttons = (0, react.useRef)([]);
			const trendRef = (0, react.useRef)(null);
			const chartBodyRef = (0, react.useRef)(null);
			const visibleParts = (0, react.useMemo)(() => TOKEN_PARTS.filter((part) => !hiddenParts.has(part)), [hiddenParts]);
			const onlyCacheReadHidden = hiddenParts.size === 1 && hiddenParts.has("cacheReadTokens");
			const hasCustomFilter = hiddenParts.size > 0 && !onlyCacheReadHidden;
			const togglePart = (part) => {
				setHiddenParts((previous) => {
					const next = new Set(previous);
					if (next.has(part)) next.delete(part);
					else if (next.size + 1 >= TOKEN_PARTS.length) next.clear();
					else next.add(part);
					return next;
				});
			};
			const toggleExcludeCacheRead = () => {
				setHiddenParts((previous) => previous.size === 1 && previous.has("cacheReadTokens") ? /* @__PURE__ */ new Set() : /* @__PURE__ */ new Set(["cacheReadTokens"]));
			};
			const dayValues = (0, react.useMemo)(() => days.map((day) => {
				if (mode !== "tokens") return BigInt(day[mode]);
				return visibleParts.reduce((sum, part) => sum + BigInt(day[part]), 0n);
			}), [
				days,
				mode,
				visibleParts
			]);
			const { rawMax, peakIndex } = (0, react.useMemo)(() => {
				let max = 0n;
				let idx = 0;
				dayValues.forEach((val, i) => {
					if (val > max) {
						max = val;
						idx = i;
					}
				});
				return {
					rawMax: max,
					peakIndex: idx
				};
			}, [dayValues]);
			const ceiling = (0, react.useMemo)(() => niceCeilingBigInt(rawMax), [rawMax]);
			const inspectedIndex = active ?? pinned;
			const inspectedDay = inspectedIndex === null ? void 0 : days[inspectedIndex];
			const pinnedDay = pinned === null ? void 0 : days[pinned];
			const positionTooltip = (0, react.useCallback)((index) => {
				const body = chartBodyRef.current;
				const bar = buttons.current[index];
				if (!body || !bar) return;
				const bodyRect = body.getBoundingClientRect();
				const barRect = bar.getBoundingClientRect();
				if (bodyRect.width <= 0) return;
				const ttWidth = 216;
				const gap = 12;
				const center = barRect.left - bodyRect.left + barRect.width / 2;
				let left = center + gap;
				if (left + ttWidth > bodyRect.width - 8) left = center - ttWidth - gap;
				left = Math.max(8, Math.min(bodyRect.width - ttWidth - 8, left));
				setTooltipLeft(Math.round(left));
			}, []);
			const selectActive = (index) => {
				setActive(index);
				positionTooltip(index);
			};
			const focusDay = (index) => {
				const next = Math.max(0, Math.min(days.length - 1, index));
				selectActive(next);
				buttons.current[next]?.focus();
			};
			(0, react.useEffect)(() => {
				if (pinned === null) return;
				const onKeyDown = (event) => {
					if (event.defaultPrevented || event.key !== "Escape") return;
					if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
					if ((0, _deepseek_ai_dsh_client_ui_primitives_client.isBehindModal)(trendRef.current)) return;
					event.preventDefault();
					event.stopPropagation();
					setPinned(null);
					setActive(null);
				};
				document.addEventListener("keydown", onKeyDown, { capture: true });
				return () => {
					document.removeEventListener("keydown", onKeyDown, { capture: true });
				};
			}, [pinned]);
			const keyboard = (event, index) => {
				if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
					event.preventDefault();
					focusDay(index + (event.key === "ArrowLeft" ? -1 : 1));
				}
				if (event.key === "Home" || event.key === "End") {
					event.preventDefault();
					focusDay(event.key === "Home" ? 0 : days.length - 1);
				}
				if (event.key === "Escape" && (pinned !== null || active !== null)) {
					event.preventDefault();
					event.stopPropagation();
					setPinned(null);
					setActive(null);
				}
			};
			const formatAxis = (val) => mode === "costMicroCents" ? historyMoney(String(val), locale) : historyNumber(String(val), locale, true);
			const dayLabels = (0, react.useMemo)(() => days.map((day) => `${day.day} · ${historyNumber(day.requests, locale)} ${t("analyticsRequests")} · ${historyNumber(day.tokens, locale)} ${t("analyticsTokens")} · ${historyMoney(day.costMicroCents, locale)}`), [
				days,
				locale,
				t
			]);
			const xTicks = (0, react.useMemo)(() => {
				if (days.length === 0) return ["—"];
				if (days.length === 1) return [dayText(days[0].day, locale)];
				const count = Math.min(days.length, days.length <= 7 ? days.length : 6);
				const dense = days.length > 7;
				const labels = [];
				for (let i = 0; i < count; i += 1) {
					const idx = Math.round(i * (days.length - 1) / (count - 1));
					labels.push(dayAxisText(days[idx].day, dense, locale));
				}
				return labels;
			}, [days, locale]);
			const yTicks = ceiling > 0n ? [
				ceiling,
				ceiling * 2n / 3n,
				ceiling / 3n,
				0n
			] : [
				0n,
				0n,
				0n,
				0n
			];
			const peakMeta = rawMax > 0n && days[peakIndex] ? translateParam(t, "analyticsPeak", {
				value: formatAxis(rawMax),
				day: dayText(days[peakIndex].day, locale)
			}) : "";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				ref: trendRef,
				className: AnalyticsDialog_module_css_default.trend,
				onKeyDown: (event) => {
					if (event.key === "Escape" && !event.defaultPrevented && (pinned !== null || active !== null)) {
						event.preventDefault();
						event.stopPropagation();
						setPinned(null);
						setActive(null);
					}
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.sectionHead,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.sectionTitleGroup,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: t("analyticsByDay") }), peakMeta ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: AnalyticsDialog_module_css_default.sectionMeta,
								children: peakMeta
							}) : null]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.segmented,
							role: "group",
							"aria-label": t("analyticsByDay"),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": mode === "tokens",
									onClick: () => {
										setMode("tokens");
									},
									children: t("analyticsTokensMode")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": mode === "requests",
									onClick: () => {
										setMode("requests");
									},
									children: t("analyticsRequestsMode")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": mode === "costMicroCents",
									onClick: () => {
										setMode("costMicroCents");
									},
									children: t("analyticsSpendMode")
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.chartSubbar,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AnalyticsDialog_module_css_default.legend,
							title: mode === "tokens" ? t("analyticsLegendHint") : void 0,
							children: mode === "tokens" ? TOKEN_PARTS.map((part) => {
								const visible = !hiddenParts.has(part);
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: AnalyticsDialog_module_css_default.legendBtn,
									"aria-pressed": visible,
									"data-hidden": !visible ? "true" : void 0,
									onClick: () => {
										togglePart(part);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { "data-part": part }), t(TOKEN_PART_LABELS[part])]
								}, part);
							}) : mode === "requests" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { "data-part": "requests" }), t("analyticsRequests")] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { "data-part": "costMicroCents" }), t("analyticsSpend")] })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.chartSubbarRight,
							children: [
								pinnedDay ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: AnalyticsDialog_module_css_default.pinnedPill,
									role: "status",
									"aria-live": "polite",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
											t("analyticsPinned"),
											" ",
											dayText(pinnedDay.day, locale)
										] }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", {
											className: AnalyticsDialog_module_css_default.pinnedVal,
											children: [
												historyNumber(pinnedDay.requests, locale),
												" · ",
												historyNumber(pinnedDay.tokens, locale, true),
												" · ",
												historyMoney(pinnedDay.costMicroCents, locale)
											]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: AnalyticsDialog_module_css_default.pinnedClear,
											"aria-label": t("analyticsClearPin"),
											title: t("analyticsClearPin"),
											onClick: () => {
												setPinned(null);
												setActive(null);
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsIcon, { name: "close" })
										})
									]
								}) : null,
								mode === "tokens" && hasCustomFilter ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: AnalyticsDialog_module_css_default.quickFilterBtn,
									onClick: () => {
										setHiddenParts(/* @__PURE__ */ new Set());
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsShowAllSeries") })
								}) : null,
								mode === "tokens" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: AnalyticsDialog_module_css_default.quickFilterBtn,
									"aria-pressed": onlyCacheReadHidden,
									title: t("analyticsExcludeCacheReadHint"),
									onClick: toggleExcludeCacheRead,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsIcon, { name: "filter" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsExcludeCacheRead") })]
								}) : null
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.chartBody,
						ref: chartBodyRef,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AnalyticsDialog_module_css_default.chartScroll,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: AnalyticsDialog_module_css_default.chart,
								style: { minWidth: days.length > 45 ? `${days.length * 10}px` : "380px" },
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: AnalyticsDialog_module_css_default.yAxis,
										"aria-hidden": "true",
										children: yTicks.map((tick, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: index === yTicks.length - 1 ? mode === "costMicroCents" ? historyMoney("0", locale) : "0" : formatAxis(tick) }, index))
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: AnalyticsDialog_module_css_default.plot,
										role: "group",
										"aria-label": t("analyticsChartHelp"),
										"data-has-hover": inspectedIndex !== null ? "true" : void 0,
										style: { gridTemplateColumns: `repeat(${Math.max(1, days.length)}, minmax(3px, 1fr))` },
										onPointerLeave: () => {
											setActive(null);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: AnalyticsDialog_module_css_default.gridlines,
											"aria-hidden": "true",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {})
											]
										}), days.map((day, index) => {
											const value = dayValues[index] ?? 0n;
											const valueStr = String(value);
											const heightPct = value === 0n || ceiling === 0n ? 0 : Math.min(100, Math.max(1.2, percentOf(valueStr, ceiling)));
											const isSelected = inspectedIndex === index;
											const isPinned = pinned === index;
											const isPeak = days.length > 1 && rawMax > 0n && index === peakIndex;
											return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												ref: (node) => {
													buttons.current[index] = node;
												},
												className: AnalyticsDialog_module_css_default.dayBar,
												"data-day": day.day,
												"data-selected": isSelected || void 0,
												"data-pinned": isPinned || void 0,
												"data-peak": isPeak || void 0,
												"aria-pressed": isPinned,
												tabIndex: index === (active ?? pinned ?? days.length - 1) ? 0 : -1,
												"aria-label": dayLabels[index],
												onPointerEnter: () => {
													selectActive(index);
												},
												onFocus: () => {
													selectActive(index);
												},
												onBlur: () => {
													setActive(null);
												},
												onKeyDown: (event) => {
													keyboard(event, index);
												},
												onClick: () => {
													setPinned(pinned === index ? null : index);
													selectActive(index);
												},
												children: [
													isPeak ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: AnalyticsDialog_module_css_default.peakDot,
														style: { insetBlockEnd: `min(calc(${heightPct}% + 4px), calc(100% - 4px))` },
														"aria-hidden": "true"
													}) : null,
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: AnalyticsDialog_module_css_default.barStack,
														style: { height: `${heightPct}%` },
														children: value > 0n ? mode === "requests" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
															"data-part": "requests",
															style: { flex: 1 }
														}) : mode === "costMicroCents" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
															"data-part": "costMicroCents",
															style: { flex: 1 }
														}) : visibleParts.map((part) => {
															const partPct = percentOf(day[part], valueStr);
															return partPct > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
																"data-part": part,
																style: { flex: partPct }
															}, part) : null;
														}) : null
													}),
													value === 0n ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: AnalyticsDialog_module_css_default.zeroDot,
														"aria-hidden": "true"
													}) : null
												]
											}, day.day);
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: AnalyticsDialog_module_css_default.xAxis,
										"aria-hidden": "true",
										children: xTicks.map((label, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: label }, index))
									})
								]
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AnalyticsDialog_module_css_default.chartTooltip,
							role: "status",
							"aria-live": pinned === null ? "off" : "polite",
							"data-visible": active !== null && inspectedDay !== void 0 ? "true" : "false",
							style: { insetInlineStart: `${tooltipLeft}px` },
							children: inspectedDay ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: AnalyticsDialog_module_css_default.ttHead,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: dayText(inspectedDay.day, locale) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [pinned === inspectedIndex ? `${t("analyticsPinned")} · ` : "", "UTC"] })]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: AnalyticsDialog_module_css_default.ttRows,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: AnalyticsDialog_module_css_default.ttRow,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsRequests") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: historyNumber(inspectedDay.requests, locale) })]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: AnalyticsDialog_module_css_default.ttRow,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsSpend") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: historyMoney(inspectedDay.costMicroCents, locale) })]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: AnalyticsDialog_module_css_default.ttSep }),
									TOKEN_PARTS.map((part) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: AnalyticsDialog_module_css_default.ttRow,
										"data-dimmed": mode === "tokens" && hiddenParts.has(part) ? "true" : void 0,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: AnalyticsDialog_module_css_default.ttLabel,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { "data-part": part }), t(TOKEN_PART_LABELS[part])]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: historyNumber(inspectedDay[part], locale, true) })]
									}, part)),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: AnalyticsDialog_module_css_default.ttSep }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: AnalyticsDialog_module_css_default.ttRow,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsCacheHit") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: [cacheHitRateOf(inspectedDay).toFixed(1), "%"] })]
									})
								]
							})] }) : null
						})]
					})
				]
			});
		}
		// src/client/usage/AnalyticsModels.tsx
		const MODEL_COLOR_VARS = [
			"var(--go-model-0)",
			"var(--go-model-1)",
			"var(--go-model-2)",
			"var(--go-model-3)",
			"var(--go-model-4)",
			"var(--go-model-5)"
		];
		const METRIC_LABELS = {
			tokens: "analyticsTokens",
			requests: "analyticsRequests",
			costMicroCents: "analyticsSpend"
		};
		function compareModels(a, b, field, asc = false) {
			if (field === "cacheHitRate") {
				const left = cacheHitRateOf(a);
				const right = cacheHitRateOf(b);
				return (left === right ? a.model.localeCompare(b.model) || a.provider.localeCompare(b.provider) : left > right ? -1 : 1) * (asc ? -1 : 1);
			}
			const left = BigInt(a[field]);
			const right = BigInt(b[field]);
			return (left === right ? a.model.localeCompare(b.model) || a.provider.localeCompare(b.provider) : left > right ? -1 : 1) * (asc ? -1 : 1);
		}
		function AnalyticsModels({ rows, totals, t, locale }) {
			const [metric, setMetric] = (0, react.useState)("tokens");
			const [sort, setSort] = (0, react.useState)({
				field: "tokens",
				ascending: false
			});
			const [fullColumns, setFullColumns] = (0, react.useState)(false);
			const [expandedKey, setExpandedKey] = (0, react.useState)(null);
			const [focusedKey, setFocusedKey] = (0, react.useState)(null);
			const [scrollEdge, setScrollEdge] = (0, react.useState)({
				left: false,
				right: false
			});
			const tableScrollRef = (0, react.useRef)(null);
			const updateScrollEdges = (0, react.useCallback)(() => {
				const el = tableScrollRef.current;
				if (!el) return;
				const left = el.scrollLeft > 1;
				const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
				setScrollEdge((previous) => previous.left === left && previous.right === right ? previous : {
					left,
					right
				});
			}, []);
			(0, react.useEffect)(() => {
				updateScrollEdges();
				const el = tableScrollRef.current;
				if (!el) return;
				if (typeof ResizeObserver === "function") {
					const observer = new ResizeObserver(updateScrollEdges);
					observer.observe(el);
					return () => {
						observer.disconnect();
					};
				}
				window.addEventListener("resize", updateScrollEdges);
				return () => {
					window.removeEventListener("resize", updateScrollEdges);
				};
			}, [
				updateScrollEdges,
				rows.length,
				fullColumns
			]);
			const ranked = (0, react.useMemo)(() => [...rows].sort((a, b) => compareModels(a, b, metric)), [rows, metric]);
			const colorMap = (0, react.useMemo)(() => {
				const map = /* @__PURE__ */ new Map();
				ranked.forEach((row, index) => {
					map.set(JSON.stringify([row.provider, row.model]), MODEL_COLOR_VARS[index % MODEL_COLOR_VARS.length]);
				});
				return map;
			}, [ranked]);
			const sortedRows = (0, react.useMemo)(() => {
				const effectiveField = sort.field === "share" ? metric : sort.field;
				if (effectiveField === metric && !sort.ascending) return ranked;
				return [...rows].sort((a, b) => compareModels(a, b, effectiveField, sort.ascending));
			}, [
				rows,
				sort.field,
				sort.ascending,
				metric,
				ranked
			]);
			const toggleSort = (field) => {
				setSort((previous) => ({
					field,
					ascending: previous.field === field ? !previous.ascending : false
				}));
			};
			const toggleExpanded = (rowKey) => {
				setExpandedKey((current) => current === rowKey ? null : rowKey);
			};
			const sortIndicator = (field) => sort.field === field ? sort.ascending ? " ↑" : " ↓" : "";
			const ariaSort = (field) => sort.field === field ? sort.ascending ? "ascending" : "descending" : "none";
			const colSpan = fullColumns ? 10 : 6;
			const topChips = ranked.slice(0, 5);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: AnalyticsDialog_module_css_default.models,
				"aria-label": t("analyticsByModel"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.sectionHead,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.sectionTitleGroup,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: t("analyticsByModel") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: AnalyticsDialog_module_css_default.sectionMeta,
								children: [
									rows.length,
									" ",
									t(rows.length === 1 ? "analyticsModelOne" : "analyticsModels"),
									" · ",
									t("analyticsClickRowHint")
								]
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.sectionActions,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: AnalyticsDialog_module_css_default.segmented,
								role: "group",
								"aria-label": t("analyticsByModel"),
								children: [
									"tokens",
									"requests",
									"costMicroCents"
								].map((value) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": metric === value,
									onClick: () => {
										setMetric(value);
										setSort({
											field: value,
											ascending: false
										});
									},
									children: t(METRIC_LABELS[value])
								}, value))
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: AnalyticsDialog_module_css_default.densityButton,
								"aria-pressed": fullColumns,
								onClick: () => {
									setFullColumns((value) => !value);
								},
								children: fullColumns ? t("analyticsCompactFields") : t("analyticsAllFields")
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.distStrip,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AnalyticsDialog_module_css_default.distBar,
							"data-has-focus": focusedKey !== null ? "true" : void 0,
							onPointerLeave: () => {
								setFocusedKey(null);
							},
							children: ranked.map((row) => {
								const rowKey = JSON.stringify([row.provider, row.model]);
								const pct = percentOf(row[metric], totals[metric]);
								if (pct <= 0) return null;
								const color = colorMap.get(rowKey);
								return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: AnalyticsDialog_module_css_default.distSeg,
									"data-focused": focusedKey === rowKey ? "true" : void 0,
									"aria-pressed": expandedKey === rowKey,
									"aria-label": `${row.model} ${formatShare(pct)}`,
									title: `${row.model} (${row.provider}): ${formatShare(pct)}`,
									style: {
										flex: `${Math.max(.6, pct)} 0 0`,
										background: color
									},
									onPointerEnter: () => {
										setFocusedKey(rowKey);
									},
									onClick: () => {
										toggleExpanded(rowKey);
									}
								}, rowKey);
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AnalyticsDialog_module_css_default.distSummary,
							onPointerLeave: () => {
								setFocusedKey(null);
							},
							children: topChips.map((row) => {
								const rowKey = JSON.stringify([row.provider, row.model]);
								const pct = percentOf(row[metric], totals[metric]);
								const color = colorMap.get(rowKey);
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: AnalyticsDialog_module_css_default.distChip,
									"data-focused": focusedKey === rowKey ? "true" : void 0,
									"aria-pressed": expandedKey === rowKey,
									onPointerEnter: () => {
										setFocusedKey(rowKey);
									},
									onClick: () => {
										toggleExpanded(rowKey);
									},
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { style: { background: color } }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: row.model }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: formatShare(pct) })
									]
								}, rowKey);
							})
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: AnalyticsDialog_module_css_default.tableWrap,
						"data-scroll-left": scrollEdge.left ? "true" : void 0,
						"data-scroll-right": scrollEdge.right ? "true" : void 0,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							ref: tableScrollRef,
							className: AnalyticsDialog_module_css_default.tableScroll,
							tabIndex: 0,
							role: "region",
							"aria-label": t("analyticsDetails"),
							onScroll: updateScrollEdges,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("table", {
								className: AnalyticsDialog_module_css_default.modelTable,
								"data-dense": fullColumns ? "full" : "compact",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("caption", {
										className: AnalyticsDialog_module_css_default.srOnly,
										children: t("analyticsDetails")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
											scope: "col",
											className: AnalyticsDialog_module_css_default.stickyCol,
											children: t("analyticsModel")
										}),
										!fullColumns ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
											scope: "col",
											"aria-sort": ariaSort("share"),
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													toggleSort("share");
												},
												children: [t("analyticsModelShare"), sortIndicator("share")]
											})
										}) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
											scope: "col",
											"aria-sort": ariaSort("requests"),
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													toggleSort("requests");
												},
												children: [t("analyticsRequests"), sortIndicator("requests")]
											})
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
											scope: "col",
											"aria-sort": ariaSort("tokens"),
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													toggleSort("tokens");
												},
												children: [t("analyticsTotalTokens"), sortIndicator("tokens")]
											})
										}),
										fullColumns ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
												scope: "col",
												"aria-sort": ariaSort("inputTokens"),
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														toggleSort("inputTokens");
													},
													children: [t("analyticsInput"), sortIndicator("inputTokens")]
												})
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
												scope: "col",
												"aria-sort": ariaSort("outputTokens"),
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														toggleSort("outputTokens");
													},
													children: [t("analyticsOutput"), sortIndicator("outputTokens")]
												})
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
												scope: "col",
												"aria-sort": ariaSort("cacheReadTokens"),
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														toggleSort("cacheReadTokens");
													},
													children: [t("analyticsCacheRead"), sortIndicator("cacheReadTokens")]
												})
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
												scope: "col",
												"aria-sort": ariaSort("cacheWriteTokens"),
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														toggleSort("cacheWriteTokens");
													},
													children: [t("analyticsCacheWrite"), sortIndicator("cacheWriteTokens")]
												})
											})
										] }) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
											scope: "col",
											"aria-sort": ariaSort("cacheHitRate"),
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													toggleSort("cacheHitRate");
												},
												children: [t("analyticsCacheHit"), sortIndicator("cacheHitRate")]
											})
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
											scope: "col",
											"aria-sort": ariaSort("costMicroCents"),
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													toggleSort("costMicroCents");
												},
												children: [t("analyticsSpend"), sortIndicator("costMicroCents")]
											})
										}),
										fullColumns ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
											scope: "col",
											"aria-sort": ariaSort("share"),
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													toggleSort("share");
												},
												children: [t("analyticsModelShare"), sortIndicator("share")]
											})
										}) : null
									] }) }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("tbody", {
										onPointerLeave: () => {
											setFocusedKey(null);
										},
										children: sortedRows.map((row) => {
											const rowKey = JSON.stringify([row.provider, row.model]);
											const pct = percentOf(row[metric], totals[metric]);
											const color = colorMap.get(rowKey);
											const isExpanded = expandedKey === rowKey;
											const isFocused = focusedKey === rowKey;
											const reqs = BigInt(row.requests);
											const avgTokens = reqs > 0n ? BigInt(row.tokens) / reqs : 0n;
											const nonCacheTokens = BigInt(row.inputTokens) + BigInt(row.outputTokens);
											const swatchStyle = { "--go-swatch": color };
											return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", {
												className: AnalyticsDialog_module_css_default.modelRow,
												"data-highlighted": isExpanded ? "true" : void 0,
												"data-focused": isFocused ? "true" : void 0,
												tabIndex: 0,
												"aria-expanded": isExpanded,
												onPointerEnter: () => {
													setFocusedKey(rowKey);
												},
												onClick: () => {
													toggleExpanded(rowKey);
												},
												onKeyDown: (event) => {
													if (event.key !== "Enter" && event.key !== " ") return;
													event.preventDefault();
													toggleExpanded(rowKey);
												},
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
														scope: "row",
														className: AnalyticsDialog_module_css_default.stickyCol,
														children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: AnalyticsDialog_module_css_default.modelCell,
															style: swatchStyle,
															children: [
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: AnalyticsDialog_module_css_default.rowChevron,
																	"aria-hidden": "true",
																	children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsIcon, { name: "chevronRight" })
																}),
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: AnalyticsDialog_module_css_default.modelSwatch,
																	"aria-hidden": "true"
																}),
																/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																	className: AnalyticsDialog_module_css_default.modelIdentity,
																	children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: row.model }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: row.provider })]
																})
															]
														})
													}),
													!fullColumns ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: AnalyticsDialog_module_css_default.shareCell,
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: AnalyticsDialog_module_css_default.rankTrack,
															"aria-hidden": "true",
															children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { style: {
																width: `${Math.max(pct > 0 ? 2 : 0, Math.min(100, pct))}%`,
																background: color
															} })
														}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: AnalyticsDialog_module_css_default.sharePct,
															children: formatShare(pct)
														})]
													}) }) : null,
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
														className: metric === "requests" ? AnalyticsDialog_module_css_default.cellPrimary : void 0,
														title: historyNumber(row.requests, locale),
														children: historyNumber(row.requests, locale)
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
														className: metric === "tokens" ? AnalyticsDialog_module_css_default.cellPrimary : void 0,
														title: historyNumber(row.tokens, locale),
														children: historyNumber(row.tokens, locale, true)
													}),
													fullColumns ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
															title: historyNumber(row.inputTokens, locale),
															children: historyNumber(row.inputTokens, locale, true)
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
															title: historyNumber(row.outputTokens, locale),
															children: historyNumber(row.outputTokens, locale, true)
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
															title: historyNumber(row.cacheReadTokens, locale),
															children: historyNumber(row.cacheReadTokens, locale, true)
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
															title: historyNumber(row.cacheWriteTokens, locale),
															children: historyNumber(row.cacheWriteTokens, locale, true)
														})
													] }) : null,
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("td", { children: [cacheHitRateOf(row).toFixed(1), "%"] }),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
														className: metric === "costMicroCents" ? AnalyticsDialog_module_css_default.cellPrimary : void 0,
														children: historyMoney(row.costMicroCents, locale)
													}),
													fullColumns ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: AnalyticsDialog_module_css_default.sharePct,
														children: formatShare(pct)
													}) }) : null
												]
											}), isExpanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tr", {
												className: AnalyticsDialog_module_css_default.drawerRow,
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
													colSpan,
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														className: AnalyticsDialog_module_css_default.drawerInner,
														children: [
															TOKEN_PARTS.map((part) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																className: AnalyticsDialog_module_css_default.drawerStat,
																children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
																	className: AnalyticsDialog_module_css_default.drawerLabel,
																	children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { "data-part": part }), t(TOKEN_PART_LABELS[part])]
																}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", {
																	title: historyNumber(row[part], locale),
																	children: historyNumber(row[part], locale, true)
																})]
															}, part)),
															/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																className: AnalyticsDialog_module_css_default.drawerStat,
																children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: AnalyticsDialog_module_css_default.drawerLabel,
																	children: t("analyticsNonCache")
																}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", {
																	title: historyNumber(String(nonCacheTokens), locale),
																	children: historyNumber(String(nonCacheTokens), locale, true)
																})]
															}),
															/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																className: AnalyticsDialog_module_css_default.drawerStat,
																children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: AnalyticsDialog_module_css_default.drawerLabel,
																	children: t("analyticsAvgPerReq")
																}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", {
																	title: historyNumber(String(avgTokens), locale),
																	children: historyNumber(String(avgTokens), locale, true)
																})]
															})
														]
													})
												})
											}) : null] }, rowKey);
										})
									})
								]
							})
						})
					})
				]
			});
		}
		// src/client/usage/AnalyticsDialog.tsx
		const RANGE_LABELS = {
			today: "analyticsRangeToday",
			"7d": "analyticsRange7d",
			"30d": "analyticsRange30d",
			"90d": "analyticsRange90d"
		};
		function AnalyticsDialog(props) {
			const { open, onClose, contextKey, ...dashboard } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Modal, {
				open,
				onClose,
				title: props.t("analyticsTitle"),
				headless: true,
				className: AnalyticsDialog_module_css_default.shell,
				children: open ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsDashboard, {
					...dashboard,
					variant: "dialog",
					onClose
				}, contextKey) : null
			});
		}
		function AnalyticsDashboard(props) {
			const { accounts, onClose, t, getLocale, theme = DEFAULT_OPENCODE_GO_THEME, variant = "dialog" } = props;
			const tokens = useGoThemeTokens(theme);
			const locale = getLocale?.();
			const { accountRef, accountName, accountEnabled, setSelected, range, setRange, ready, key, report, error, quota, loading, refresh } = useAnalyticsData(props);
			const HeadingTag = variant === "page" ? "h2" : "h1";
			const currentQuota = accountEnabled && quota?.reading && !quota.failure ? quota.reading.usage : null;
			const quotaFailed = accountEnabled && Boolean(quota?.failure);
			const showQuotaSlot = currentQuota !== null || quotaFailed;
			const statusText = report ? `${t("analyticsRefreshed")} ${formatDateTime(report.generatedAt, locale, {
				timeZone: "UTC",
				hour: "2-digit",
				minute: "2-digit"
			})} UTC` : "";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: AnalyticsDialog_module_css_default.dashboard,
				style: themeStyle(tokens),
				"aria-busy": loading,
				"data-variant": variant,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: AnalyticsDialog_module_css_default.header,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.brand,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: AnalyticsDialog_module_css_default.brandIcon,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GoRowIcon, { size: 17 })
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("titleLabel") })]
						}), onClose ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: AnalyticsDialog_module_css_default.iconButton,
							onClick: onClose,
							"aria-label": t("analyticsClose"),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsIcon, { name: "close" })
						}) : null]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.heading,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(HeadingTag, {
							className: AnalyticsDialog_module_css_default.headingTitle,
							children: t("analyticsTitle")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("analyticsSubtitle") })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: AnalyticsDialog_module_css_default.source,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}), t("analyticsKicker")]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.toolbar,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.toolbarLeft,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AccountSelect, {
								size: "md",
								accounts,
								value: accountRef,
								onChange: setSelected,
								label: t("analyticsAccountShort"),
								ariaLabel: t("analyticsAccount"),
								defaultName: t("accountDefault"),
								disabledLabel: t("poolOff")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: AnalyticsDialog_module_css_default.statusStamp,
								"aria-live": "polite",
								children: [statusText ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: statusText }) : null, loading && report ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsRefreshing") }) : null]
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AnalyticsDialog_module_css_default.toolbarRight,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: AnalyticsDialog_module_css_default.rangeGroup,
									role: "group",
									"aria-label": t("analyticsRange"),
									children: ANALYTICS_RANGES.map((value) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": value === range,
										onClick: () => {
											setRange(value);
										},
										children: t(RANGE_LABELS[value])
									}, value))
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: AnalyticsDialog_module_css_default.utc,
									children: "UTC"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: AnalyticsDialog_module_css_default.toolbarActions,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: AnalyticsDialog_module_css_default.iconButton,
										"data-loading": loading ? "true" : void 0,
										onClick: refresh,
										disabled: !ready || loading || !accountRef,
										"aria-label": t("analyticsRefresh"),
										title: t("analyticsRefresh"),
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsIcon, { name: "refresh" })
									})
								})
							]
						})]
					}),
					!accountRef ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.state,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsIcon, { name: "chart" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("analyticsNoAccounts") })]
					}) : null,
					accountRef && !ready ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: AnalyticsDialog_module_css_default.state,
						role: "status",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("analyticsUnavailable") })
					}) : null,
					error ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.notice,
						role: "alert",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: report ? t("analyticsStale") : errorText(error, t) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: refresh,
							disabled: loading,
							children: t("analyticsRetry")
						})]
					}) : null,
					loading && !report && accountRef ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.state,
						role: "status",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: AnalyticsDialog_module_css_default.spinner }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("analyticsLoading") })]
					}) : null,
					report ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewBand, {
						report,
						range,
						quota: currentQuota,
						quotaFailed,
						showQuotaSlot,
						accountName,
						t,
						locale
					}) : showQuotaSlot ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
						className: AnalyticsDialog_module_css_default.quotaStandalone,
						"aria-label": t("analyticsQuota"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuotaPanel, {
							quota: currentQuota,
							quotaFailed,
							accountName,
							t,
							locale
						})
					}) : null,
					report ? report.totals.requests === "0" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: AnalyticsDialog_module_css_default.empty,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsIcon, { name: "chart" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("analyticsEmpty") })]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [report.byDay && report.byDay.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsTrend, {
						days: report.byDay,
						t,
						locale
					}, key) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsModels, {
						rows: report.byModel,
						totals: report.totals,
						t,
						locale
					}, `${key}:models`)] }) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("footer", {
						className: AnalyticsDialog_module_css_default.footer,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("analyticsKicker"),
							" · ",
							t("analyticsLagHint")
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsAmountHint") })]
					})
				]
			});
		}
		// src/client/usage/ComposerUsage.tsx
		const COMPOSER_PANEL_HEIGHT = 418;
		const COMPOSER_PANEL_TREE_HEIGHT = 480;
		const MAX_INSPECT_DEPTH = 12;
		const INITIAL_VISIBLE_BRANCHES = 5;
		const noSubscription$1 = () => () => {};
		const noConversation$1 = () => void 0;
		function fallbackBucket(report) {
			return {
				...report.totals,
				...report.costMicroCents === void 0 ? {} : { costMicroCents: report.costMicroCents },
				...report.peakExtraMicroCents === void 0 ? {} : { peakExtraMicroCents: report.peakExtraMicroCents },
				costComplete: report.costComplete
			};
		}
		function hasTaskBranches(report) {
			return (report.task?.branchCount ?? 0) > 0 || (report.branches?.length ?? 0) > 0;
		}
		function compactNumber(value, locale) {
			const number = typeof value === "string" ? Number(value) : value;
			if (!Number.isFinite(number)) return "—";
			try {
				return new Intl.NumberFormat(locale, {
					notation: "compact",
					maximumFractionDigits: 1
				}).format(number);
			} catch {
				return String(number);
			}
		}
		function computeShareSegments(report, t) {
			const main = report.main?.total ?? fallbackBucket(report);
			const team = report.team;
			const subagents = report.subagents;
			const raw = [
				{
					key: "main",
					label: t("composerUsageMainSession"),
					className: ComposerUsage_module_css_default.segMain,
					bucket: main,
					countText: void 0
				},
				...team && team.members > 0 ? [{
					key: "team",
					label: t("composerUsageTeamGroup"),
					className: ComposerUsage_module_css_default.segTeam,
					bucket: team.total,
					countText: formatTranslated(t, "composerUsageTeamMembers", { count: team.members })
				}] : [],
				...subagents && subagents.branches > 0 ? [{
					key: "subagent",
					label: t(team && team.members > 0 ? "composerUsageOtherSubagentsGroup" : "composerUsageSubagentsGroup"),
					className: ComposerUsage_module_css_default.segSubagent,
					bucket: subagents.total,
					countText: formatTranslated(t, "composerUsageBranchCount", { count: subagents.branches })
				}] : []
			];
			const useCost = raw.reduce((sum, item) => sum + (item.bucket.costMicroCents ?? 0), 0) > 0 && raw.every((item) => item.bucket.costComplete);
			const weights = raw.map((item) => useCost ? item.bucket.costMicroCents ?? 0 : item.bucket.tokens);
			const totalWeight = weights.reduce((sum, value) => sum + value, 0);
			return {
				basis: useCost ? "cost" : "tokens",
				segments: raw.map((item, index) => ({
					key: item.key,
					label: item.label,
					className: item.className,
					weight: weights[index],
					percent: totalWeight > 0 ? weights[index] / totalWeight * 100 : 0,
					tokens: item.bucket.tokens,
					costMicroCents: item.bucket.costMicroCents,
					costComplete: item.bucket.costComplete,
					countText: item.countText
				}))
			};
		}
		function formatGap(gap, t) {
			switch (gap.kind) {
				case "unpriced-model": return gap.detail ? formatTranslated(t, "composerUsageGapUnpricedModel", {
					count: gap.count,
					detail: gap.detail
				}) : formatTranslated(t, "composerUsageGapUnpricedModelNoDetail", { count: gap.count });
				case "missing-usage": return formatTranslated(t, "composerUsageGapMissingUsage", { count: gap.count });
				case "external-subagent": return formatTranslated(t, "composerUsageGapExternalSubagent", { count: gap.count });
				case "session-unavailable": return formatTranslated(t, "composerUsageGapSessionUnavailable", { count: gap.count });
				case "session-corrupt": return formatTranslated(t, "composerUsageGapSessionCorrupt", { count: gap.count });
				case "truncated": return formatTranslated(t, "composerUsageGapTruncated", { count: gap.count });
			}
		}
		function BarSpark({ turns, label, t, locale, activeIndex, onActiveIndex }) {
			const max = turns.reduce((top, row) => row.tokens > top ? row.tokens : top, 0);
			if (max <= 0) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: ComposerUsage_module_css_default.spark,
				role: "img",
				"aria-label": label,
				onPointerLeave: () => {
					onActiveIndex(null);
				},
				children: turns.map((row, index) => {
					const text = `${formatTranslated(t, "composerUsageTurnLabel", { turn: row.turn })} · ${compactNumber(row.tokens, locale)}`;
					return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: ComposerUsage_module_css_default.barButton,
						title: text,
						"aria-label": text,
						"data-latest": index === turns.length - 1 ? "" : void 0,
						"data-active": activeIndex === index ? "" : void 0,
						onPointerEnter: () => {
							onActiveIndex(index);
						},
						onFocus: () => {
							onActiveIndex(index);
						},
						onBlur: () => {
							onActiveIndex(null);
						},
						children: row.tokens === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("em", {
							className: ComposerUsage_module_css_default.zeroDot,
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { style: { height: `${Math.max(4, row.tokens / max * 100)}%` } })
					}, row.turn);
				})
			});
		}
		function CostHero({ microCents, peakExtraMicroCents, complete, t, locale }) {
			if (microCents === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: ComposerUsage_module_css_default.heroRight,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", {
					className: ComposerUsage_module_css_default.costSub,
					children: t("composerUsageNoCost")
				})
			});
			const hasPeak = peakExtraMicroCents !== void 0 && peakExtraMicroCents > 0;
			const baseMicroCents = hasPeak ? Math.max(0, microCents - peakExtraMicroCents) : microCents;
			const peakText = hasPeak ? formatTranslated(t, "composerUsagePeakExtra", {
				peak: historyMoney(String(peakExtraMicroCents), locale),
				base: historyMoney(String(baseMicroCents), locale)
			}) : void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: ComposerUsage_module_css_default.heroRight,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", {
						className: ComposerUsage_module_css_default.costPill,
						"data-incomplete": !complete ? "" : void 0,
						children: [
							"≈ ",
							historyMoney(String(microCents), locale),
							complete ? "" : "*"
						]
					}),
					!complete ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", {
						className: ComposerUsage_module_css_default.costSub,
						children: t("composerUsagePartialCost")
					}) : null,
					peakText ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", {
						className: ComposerUsage_module_css_default.peakSub,
						title: peakText,
						children: peakText
					}) : complete ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", {
						className: ComposerUsage_module_css_default.costSub,
						children: t("composerUsageEstimateHint")
					}) : null
				]
			});
		}
		function BranchRow({ branch, onDrill, drillBlockedTitle, t, locale }) {
			const unavailable = branch.status === "external" || branch.status === "missing";
			const display = branch.name || branch.label || branch.sessionId;
			const taskBadge = branch.taskStatus === "in_progress" ? {
				text: t("composerUsageTaskInProgress"),
				className: `${ComposerUsage_module_css_default.badge} ${ComposerUsage_module_css_default.badgeAccent}`
			} : branch.taskStatus === "pending" ? {
				text: t("composerUsageTaskPending"),
				className: ComposerUsage_module_css_default.badge
			} : branch.taskStatus === "completed" ? {
				text: t("composerUsageTaskCompleted"),
				className: `${ComposerUsage_module_css_default.badge} ${ComposerUsage_module_css_default.badgeSuccess}`
			} : void 0;
			const content = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: ComposerUsage_module_css_default.branchMain,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: ComposerUsage_module_css_default.branchNameLine,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: ComposerUsage_module_css_default.branchName,
						title: branch.label && branch.name ? `${branch.name} · ${branch.label}` : display,
						children: display
					})
				}), taskBadge || branch.descendantCount > 0 || branch.status === "running" || unavailable ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: ComposerUsage_module_css_default.branchBadges,
					children: [
						taskBadge ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: taskBadge.className,
							title: branch.taskTitle,
							children: taskBadge.text
						}) : null,
						branch.descendantCount > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: `${ComposerUsage_module_css_default.badge} ${ComposerUsage_module_css_default.badgeAccent}`,
							children: formatTranslated(t, "composerUsageDescendantsBadge", { count: branch.descendantCount })
						}) : null,
						branch.status === "running" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: `${ComposerUsage_module_css_default.badge} ${ComposerUsage_module_css_default.badgeSuccess}`,
							children: t("composerUsageBranchRunning")
						}) : null,
						branch.status === "external" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: `${ComposerUsage_module_css_default.badge} ${ComposerUsage_module_css_default.badgeWarn}`,
							children: t("composerUsageBranchExternal")
						}) : null,
						branch.status === "missing" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: `${ComposerUsage_module_css_default.badge} ${ComposerUsage_module_css_default.badgeWarn}`,
							children: t("composerUsageBranchMissing")
						}) : null
					]
				}) : null]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: ComposerUsage_module_css_default.branchMeta,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: ComposerUsage_module_css_default.branchNumbers,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: unavailable && branch.subtree.requests === 0 ? "—" : compactNumber(branch.subtree.tokens, locale) }), branch.subtree.costMicroCents !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", {
						"data-incomplete": !branch.subtree.costComplete ? "" : void 0,
						children: [
							"≈",
							historyMoney(String(branch.subtree.costMicroCents), locale),
							branch.subtree.costComplete ? "" : "*"
						]
					}) : null]
				}), !unavailable && onDrill ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronRight$1, { className: ComposerUsage_module_css_default.branchChevron }) : null]
			})] });
			if (unavailable || !onDrill) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: ComposerUsage_module_css_default.branchRow,
				"data-unavailable": unavailable ? "" : void 0,
				children: content
			});
			if (drillBlockedTitle !== void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: ComposerUsage_module_css_default.branchRow,
				disabled: true,
				title: drillBlockedTitle,
				children: content
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: ComposerUsage_module_css_default.branchRow,
				onClick: () => onDrill(branch),
				children: content
			});
		}
		function SessionPanel({ report, onDrill, drillBlockedTitle, t, locale }) {
			const [activeTurn, setActiveTurn] = (0, react.useState)(null);
			const [expandedGroups, setExpandedGroups] = (0, react.useState)({
				team: false,
				sub: false
			});
			(0, react.useEffect)(() => {
				setActiveTurn(null);
			}, [report.sessionId, report.byTurn.length]);
			(0, react.useEffect)(() => {
				setExpandedGroups({
					team: false,
					sub: false
				});
			}, [report.sessionId]);
			const mainTotal = report.main?.total ?? fallbackBucket(report);
			const taskTotal = report.task?.total ?? mainTotal;
			const mainCompaction = report.main?.compaction;
			const taskCompaction = report.task?.compaction;
			const branches = report.branches ?? [];
			const gaps = report.gaps ?? [];
			const hasBranches = hasTaskBranches(report);
			const cacheBase = mainTotal.inputTokens + mainTotal.cacheReadTokens + mainTotal.cacheWriteTokens;
			const cacheHit = cacheBase === 0 ? void 0 : mainTotal.cacheReadTokens / cacheBase * 100;
			if (taskTotal.requests === 0 && branches.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: ComposerUsage_module_css_default.empty,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChartIcon, { className: ComposerUsage_module_css_default.emptyIcon }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("composerUsageNoGo") }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageSessionSource") })
				]
			});
			const turns = report.byTurn;
			const inspected = activeTurn !== null ? turns[activeTurn] : turns.at(-1);
			const share = hasBranches ? computeShareSegments(report, t) : void 0;
			const segments = share?.segments ?? [];
			const shareBasis = share?.basis ?? "tokens";
			const visibleSegments = segments.filter((seg) => seg.weight > 0);
			const teamBranches = branches.filter((branch) => branch.category === "team");
			const subagentBranches = branches.filter((branch) => branch.category !== "team");
			const shownTeamBranches = expandedGroups.team ? teamBranches : teamBranches.slice(0, INITIAL_VISIBLE_BRANCHES);
			const shownSubagentBranches = expandedGroups.sub ? subagentBranches : subagentBranches.slice(0, INITIAL_VISIBLE_BRANCHES);
			const hasTeamGroup = teamBranches.length > 0;
			const branchTotal = report.task?.branchCount ?? branches.length;
			const showCompaction = (taskCompaction?.requests ?? 0) > 0;
			const compactionInclChildren = (taskCompaction?.requests ?? 0) > (mainCompaction?.requests ?? 0);
			const mainDetails = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.metricGrid,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageRequests") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: historyNumber(String(mainTotal.requests), locale) })] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageTurns") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: historyNumber(String(report.turns), locale) })] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageCacheHit") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: cacheHit === void 0 ? "—" : `${cacheHit.toFixed(1)}%` })] })
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.infoRows,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageUncachedInput") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: historyNumber(String(mainTotal.inputTokens), locale, true) })] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageOutput") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: historyNumber(String(mainTotal.outputTokens), locale, true) })] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageCacheRead") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: historyNumber(String(mainTotal.cacheReadTokens), locale, true) })] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageCacheWrite") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: historyNumber(String(mainTotal.cacheWriteTokens), locale, true) })] }),
						mainTotal.reasoningTokens > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageReasoning") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: historyNumber(String(mainTotal.reasoningTokens), locale, true) })] }) : null,
						report.startedAt !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageSessionStart") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: formatDateTime(report.startedAt, locale, {
							month: "numeric",
							day: "numeric",
							hour: "2-digit",
							minute: "2-digit"
						}) })] }) : null
					]
				}),
				turns.length > 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.turnBlock,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ComposerUsage_module_css_default.turnHead,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("composerUsagePerTurn") }), inspected ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", {
								className: ComposerUsage_module_css_default.turnReadout,
								children: [
									formatTranslated(t, "composerUsageTurnLabel", { turn: inspected.turn }),
									" · ",
									compactNumber(inspected.tokens, locale)
								]
							}) : null]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BarSpark, {
							turns,
							label: t("composerUsagePerTurn"),
							t,
							locale,
							activeIndex: activeTurn,
							onActiveIndex: setActiveTurn
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ComposerUsage_module_css_default.chartAxis,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: formatTranslated(t, "composerUsageTurnLabel", { turn: turns[0].turn }) }),
								turns.length > 2 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: formatTranslated(t, "composerUsageTurnLabel", { turn: turns[Math.floor(turns.length / 2)].turn }) }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: formatTranslated(t, "composerUsageTurnLabel", { turn: turns.at(-1).turn }) })
							]
						})
					]
				}) : null
			] });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.heroCard,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: ComposerUsage_module_css_default.heroLeft,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ComposerUsage_module_css_default.heroLabel,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ComposerUsage_module_css_default.scopeDot,
								"aria-hidden": "true"
							}), hasBranches ? `${t("composerUsageTaskTotal")} · ${formatTranslated(t, "composerUsageSessionCount", { count: report.task?.sessions ?? 1 })}` : t("composerUsageTotal")]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", {
							className: ComposerUsage_module_css_default.heroValue,
							children: [compactNumber(taskTotal.tokens, locale), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: "tok" })]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CostHero, {
						microCents: taskTotal.costMicroCents,
						peakExtraMicroCents: taskTotal.peakExtraMicroCents,
						complete: taskTotal.costComplete,
						t,
						locale
					})]
				}),
				hasBranches ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.shareBlock,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ComposerUsage_module_css_default.shareHead,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(shareBasis === "cost" ? "composerUsageShareCost" : "composerUsageShareTokens") }), shareBasis === "tokens" && !taskTotal.costComplete ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageShareTokensPartial") }) : null]
						}),
						visibleSegments.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: ComposerUsage_module_css_default.shareBar,
							role: "img",
							"aria-label": t(shareBasis === "cost" ? "composerUsageShareCost" : "composerUsageShareTokens"),
							children: visibleSegments.map((seg) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
								className: seg.className,
								style: { flexGrow: seg.weight },
								title: `${seg.label} · ${seg.percent.toFixed(0)}%`
							}, seg.key))
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: ComposerUsage_module_css_default.shareLegend,
							children: segments.map((seg) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: ComposerUsage_module_css_default.shareRow,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: ComposerUsage_module_css_default.shareKey,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: `${ComposerUsage_module_css_default.shareDot} ${seg.className}`,
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: seg.label }),
										seg.countText ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: seg.countText }) : null
									]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: ComposerUsage_module_css_default.shareVal,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: compactNumber(seg.tokens, locale) }), seg.costMicroCents !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [
										"≈",
										historyMoney(String(seg.costMicroCents), locale),
										seg.costComplete ? "" : "*"
									] }) : null]
								})]
							}, seg.key))
						})
					]
				}) : null,
				showCompaction && taskCompaction ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.compactionRow,
					title: compactionInclChildren ? t("composerUsageCompactionInclChildren") : void 0,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: ComposerUsage_module_css_default.compactionLeft,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("composerUsageCompaction") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ComposerUsage_module_css_default.compactionCount,
								children: formatTranslated(t, "composerUsageCompactionCalls", { count: taskCompaction.requests })
							}),
							compactionInclChildren ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ComposerUsage_module_css_default.compactionTag,
								children: t("composerUsageCompactionInclChildren")
							}) : null
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: ComposerUsage_module_css_default.compactionRight,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: compactNumber(taskCompaction.tokens, locale) }), taskCompaction.costMicroCents !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [
							"≈",
							historyMoney(String(taskCompaction.costMicroCents), locale),
							taskCompaction.costComplete ? "" : "*"
						] }) : null]
					})]
				}) : null,
				hasTeamGroup ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.branchSection,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ComposerUsage_module_css_default.sectionHead,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("composerUsageTeamGroup") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: formatTranslated(t, "composerUsageTeamMembers", { count: report.team?.members ?? teamBranches.length }) })]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: ComposerUsage_module_css_default.branchList,
							children: shownTeamBranches.map((branch) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BranchRow, {
								branch,
								onDrill,
								drillBlockedTitle: drillBlockedTitle?.(branch),
								t,
								locale
							}, branch.sessionId))
						}),
						teamBranches.length > INITIAL_VISIBLE_BRANCHES ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: ComposerUsage_module_css_default.branchMore,
							onClick: () => {
								setExpandedGroups((prev) => ({
									...prev,
									team: !prev.team
								}));
							},
							children: expandedGroups.team ? t("composerUsageBranchesCollapse") : formatTranslated(t, "composerUsageBranchesExpand", { count: teamBranches.length })
						}) : null
					]
				}) : null,
				subagentBranches.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.branchSection,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ComposerUsage_module_css_default.sectionHead,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(hasTeamGroup ? "composerUsageOtherSubagentsGroup" : "composerUsageSubagentsGroup") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: formatTranslated(t, "composerUsageBranchCount", { count: subagentBranches.length }) })]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: ComposerUsage_module_css_default.branchList,
							children: shownSubagentBranches.map((branch) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BranchRow, {
								branch,
								onDrill,
								drillBlockedTitle: drillBlockedTitle?.(branch),
								t,
								locale
							}, branch.sessionId))
						}),
						subagentBranches.length > INITIAL_VISIBLE_BRANCHES ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: ComposerUsage_module_css_default.branchMore,
							onClick: () => {
								setExpandedGroups((prev) => ({
									...prev,
									sub: !prev.sub
								}));
							},
							children: expandedGroups.sub ? t("composerUsageBranchesCollapse") : formatTranslated(t, "composerUsageBranchesExpand", { count: subagentBranches.length })
						}) : null
					]
				}) : null,
				branchTotal > branches.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: ComposerUsage_module_css_default.branchTruncated,
					children: formatTranslated(t, "composerUsageBranchesTruncated", {
						shown: branches.length,
						total: branchTotal
					})
				}) : null,
				gaps.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.gapBox,
					role: "note",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: ComposerUsage_module_css_default.gapTitle,
						children: t("composerUsageGapTitle")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
						className: ComposerUsage_module_css_default.gapList,
						children: gaps.map((gap, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: formatGap(gap, t) }, `${gap.kind}-${gap.detail ?? ""}-${index}`))
					})]
				}) : null,
				hasBranches ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
					className: ComposerUsage_module_css_default.mainDetails,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", {
						className: ComposerUsage_module_css_default.mainSummary,
						children: t("composerUsageMainDetails")
					}), mainDetails]
				}) : mainDetails,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: ComposerUsage_module_css_default.note,
					children: t("composerUsageNotAdditive")
				})
			] });
		}
		function TodayPanel({ report, loading, failure, onRetry, t, locale }) {
			const [activeDay, setActiveDay] = (0, react.useState)(null);
			(0, react.useEffect)(() => {
				setActiveDay(null);
			}, [report]);
			if (failure) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: ComposerUsage_module_css_default.error,
				role: "alert",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("composerUsageUnavailable") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onRetry,
					children: t("composerUsageRetry")
				})]
			});
			if (loading && report === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: ComposerUsage_module_css_default.empty,
				role: "status",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: ComposerUsage_module_css_default.spinner }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("composerUsageLoading") })]
			});
			if (report === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: ComposerUsage_module_css_default.empty,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChartIcon, { className: ComposerUsage_module_css_default.emptyIcon }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("composerUsageUnavailable") })]
			});
			const today = report.byDay.find((row) => row.day === utcToday());
			if (today === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: ComposerUsage_module_css_default.empty,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChartIcon, { className: ComposerUsage_module_css_default.emptyIcon }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("composerUsageTodayEmpty") })]
			});
			const maximum = Math.max(1, ...report.byDay.map((row) => Number(row.tokens)));
			const hasInput = BigInt(today.inputTokens) + BigInt(today.cacheReadTokens) + BigInt(today.cacheWriteTokens) > 0n;
			const inspected = activeDay !== null ? report.byDay[activeDay] : report.byDay.at(-1);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.heroCard,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: ComposerUsage_module_css_default.heroLeft,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ComposerUsage_module_css_default.heroLabel,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: `${ComposerUsage_module_css_default.scopeDot} ${ComposerUsage_module_css_default.scopeToday}`,
									"aria-hidden": "true"
								}),
								t("composerUsageTodayTab"),
								" · ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: "UTC" })
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", {
							className: ComposerUsage_module_css_default.heroValue,
							children: [compactNumber(today.tokens, locale), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: "tok" })]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: ComposerUsage_module_css_default.heroRight,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
							className: ComposerUsage_module_css_default.costPill,
							children: historyMoney(today.costMicroCents, locale)
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", {
							className: ComposerUsage_module_css_default.costSub,
							children: t("composerUsageOfficialCost")
						})]
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.metricGrid,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageRequests") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: historyNumber(today.requests, locale) })] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageCacheHit") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: hasInput ? cacheHitRateOf(today).toFixed(1) + "%" : "—" })] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("composerUsageLast7") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: historyNumber(String(report.totals.tokens), locale, true) })] })
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: ComposerUsage_module_css_default.turnBlock,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ComposerUsage_module_css_default.turnHead,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("composerUsageLast7") }), inspected ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", {
								className: ComposerUsage_module_css_default.turnReadout,
								children: [
									dayText(inspected.day, locale),
									" · ",
									compactNumber(inspected.tokens, locale)
								]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: "UTC" })]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: ComposerUsage_module_css_default.todayBars,
							onPointerLeave: () => {
								setActiveDay(null);
							},
							children: report.byDay.map((row, index) => {
								const tokens = Number(row.tokens);
								const label = `${dayText(row.day, locale)} · ${historyNumber(row.tokens, locale)}`;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: ComposerUsage_module_css_default.barButton,
									title: label,
									"aria-label": label,
									"data-latest": index === report.byDay.length - 1 ? "" : void 0,
									"data-active": activeDay === index ? "" : void 0,
									onPointerEnter: () => {
										setActiveDay(index);
									},
									onFocus: () => {
										setActiveDay(index);
									},
									onBlur: () => {
										setActiveDay(null);
									},
									children: tokens === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("em", {
										className: ComposerUsage_module_css_default.zeroDot,
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { style: { height: `${Math.max(4, tokens / maximum * 100)}%` } })
								}, row.day);
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ComposerUsage_module_css_default.chartAxis,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: dayText(report.byDay[0].day, locale) }),
								report.byDay.length > 2 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: dayText(report.byDay[Math.floor(report.byDay.length / 2)].day, locale) }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: dayText(report.byDay.at(-1).day, locale) })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: ComposerUsage_module_css_default.note,
					children: t("composerUsageTodayHint")
				})
			] });
		}
		function ComposerUsage(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HostSchemeProvider, {
				source: props.hostScheme,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComposerUsageContent, { ...props })
			});
		}
		function ComposerUsageContent({ settings, sessionId, activeConversation, readSessionUsage, watchSessionUsage, readAnalytics, analyticsReady, ...props }) {
			const config = useSettingsSnapshot(settings);
			const panelId = (0, react.useId)();
			const credentialRevision = useUsageRevision(props.usageStore);
			const active = (0, react.useSyncExternalStore)(activeConversation?.subscribe ?? noSubscription$1, activeConversation?.getSnapshot ?? noConversation$1, activeConversation?.getSnapshot ?? noConversation$1);
			const sessionAccount = active?.id === sessionId ? active.account : void 0;
			const appearanceTheme = config.value?.appearanceTheme ?? "native";
			const tokens = useGoThemeTokens(appearanceTheme);
			const locale = props.getLocale?.();
			const enabled = config.status === "ready" && config.value?.enabled !== false && (config.value?.showComposerUsage ?? true);
			const accounts = enabledAccounts(config.value ?? {});
			const allDisabled = accounts.length === 0 && (config.value?.accounts?.length ?? 0) > 0;
			const defaultRef = previewRefOf(config.value ?? {});
			const desiredRef = sessionAccount && accounts.some((account) => account.apiKeyEnv === sessionAccount.ref) ? sessionAccount.ref : defaultRef;
			const [credentialRetry, setCredentialRetry] = (0, react.useState)(0);
			const credentialState = useSidebarCredentials(enabled, accounts, credentialRevision, props.describeCredentials, credentialRetry);
			const configured = credentialState.status === "ready";
			const callingRef = configured && !credentialState.configured.includes(desiredRef) ? credentialState.configured.includes(defaultRef) ? defaultRef : credentialState.configured[0] : desiredRef;
			const accountName = accounts.find((account) => account.apiKeyEnv === callingRef)?.name || props.t("accountDefault");
			const rootRef = (0, react.useRef)(null);
			const triggerRef = (0, react.useRef)(null);
			const panelRef = (0, react.useRef)(null);
			const reader = (0, react.useRef)(readSessionUsage);
			reader.current = readSessionUsage;
			const [pinned, setPinned] = (0, react.useState)(false);
			const [preview, setPreview] = (0, react.useState)(false);
			const [details, setDetails] = (0, react.useState)(false);
			const open = enabled && configured && (pinned || preview);
			const hoverTimer = (0, react.useRef)(void 0);
			const focusPanelOnPin = (0, react.useRef)(false);
			const cancelHover = () => clearTimeout(hoverTimer.current);
			const restoringFocus = (0, react.useRef)(false);
			const focusTrigger = () => {
				restoringFocus.current = true;
				triggerRef.current?.focus({ preventScroll: true });
				restoringFocus.current = false;
			};
			const enter = (pointerType) => {
				cancelHover();
				if (pointerType === "mouse" && !open) hoverTimer.current = setTimeout(() => setPreview(true), 200);
			};
			const leave = () => {
				cancelHover();
				hoverTimer.current = setTimeout(() => setPreview(false), 180);
			};
			(0, react.useEffect)(() => {
				if (!enabled || credentialState.status === "failed" || credentialState.status === "unconfigured") {
					setPinned(false);
					setPreview(false);
					setDetails(false);
				}
				return () => clearTimeout(hoverTimer.current);
			}, [enabled, credentialState.status]);
			const [tab, setTab] = (0, react.useState)("session");
			const [report, setReport] = (0, react.useState)(null);
			const [sessionFailure, setSessionFailure] = (0, react.useState)(null);
			const [sessionLoading, setSessionLoading] = (0, react.useState)(false);
			const [inspectStack, setInspectStack] = (0, react.useState)([]);
			const [inspectState, setInspectState] = (0, react.useState)(null);
			const [inspectRetry, setInspectRetry] = (0, react.useState)(0);
			const inspectSeq = (0, react.useRef)(0);
			const refreshSession = (0, react.useRef)(() => {});
			const [position, setPosition] = (0, react.useState)({
				left: 12,
				bottom: 0,
				width: 340,
				height: COMPOSER_PANEL_HEIGHT,
				maxHeight: COMPOSER_PANEL_HEIGHT
			});
			const identity = JSON.stringify([
				credentialRevision,
				config.value?.baseURL,
				config.value?.proxyURL,
				accounts.find((account) => account.apiKeyEnv === callingRef)?.id
			]);
			const analyticsAvailable = useAnalyticsReady(analyticsReady);
			const { report: todayReport, loading: todayLoading, failure: todayError, refresh: refreshToday } = useAccountHistory(open && tab === "today" && analyticsAvailable, callingRef, "7d", readAnalytics, identity);
			const currentReport = report?.id === sessionId ? report.value : null;
			const currentFailure = sessionFailure?.id === sessionId ? sessionFailure.error : null;
			const rootHasBranches = currentReport !== null && hasTaskBranches(currentReport);
			const targetPanelHeight = rootHasBranches || inspectStack.length > 0 ? COMPOSER_PANEL_TREE_HEIGHT : COMPOSER_PANEL_HEIGHT;
			const activeInspect = inspectStack.at(-1);
			const inspectLive = (0, react.useRef)(false);
			inspectLive.current = open && activeInspect !== void 0;
			(0, react.useEffect)(() => {
				setInspectStack([]);
				setInspectState(null);
				inspectSeq.current++;
			}, [sessionId]);
			(0, react.useEffect)(() => {
				if (!open) {
					setInspectStack([]);
					setInspectState(null);
					inspectSeq.current++;
				}
			}, [open]);
			(0, react.useEffect)(() => {
				if (!open || !activeInspect) return;
				const targetId = activeInspect.id;
				const seq = ++inspectSeq.current;
				setInspectState((prev) => prev?.id === targetId ? {
					...prev,
					loading: true,
					error: void 0
				} : {
					id: targetId,
					loading: true
				});
				reader.current(targetId).then((value) => {
					if (inspectSeq.current !== seq) return;
					if (value.sessionId !== targetId) throw new Error("Session identity mismatch");
					setInspectState({
						id: targetId,
						value,
						loading: false
					});
				}).catch((error) => {
					if (inspectSeq.current !== seq) return;
					setInspectState({
						id: targetId,
						error,
						loading: false
					});
				});
			}, [
				open,
				activeInspect,
				inspectRetry
			]);
			(0, react.useEffect)(() => {
				if (!enabled || !configured) return;
				let alive = true;
				let busy = false;
				let pending = false;
				let connected = false;
				let timer;
				let stop;
				const schedule = (delay) => {
					clearTimeout(timer);
					timer = setTimeout(load, delay);
				};
				const load = () => {
					clearTimeout(timer);
					timer = void 0;
					if (!alive || document.visibilityState === "hidden") return;
					if (busy) {
						pending = true;
						return;
					}
					pending = false;
					busy = true;
					setSessionLoading(true);
					reader.current(sessionId).then((value) => {
						if (!alive) return;
						if (value.sessionId !== sessionId) throw new Error("Session identity mismatch");
						setReport({
							id: sessionId,
							value
						});
						setSessionFailure(null);
						if (inspectLive.current) setInspectRetry((n) => n + 1);
					}).catch((error) => {
						if (!alive) return;
						setSessionFailure({
							id: sessionId,
							error
						});
						if (document.visibilityState !== "hidden") schedule(6e4);
					}).finally(() => {
						busy = false;
						if (!alive) return;
						setSessionLoading(false);
						if (document.visibilityState === "hidden") return;
						if (pending) schedule(250);
						else if (!connected) schedule(6e4);
					});
				};
				refreshSession.current = load;
				const visible = () => {
					stop?.();
					stop = void 0;
					clearTimeout(timer);
					connected = pending = false;
					if (document.visibilityState === "hidden") return;
					if (!watchSessionUsage) {
						load();
						return;
					}
					schedule(3e3);
					stop = watchSessionUsage(sessionId, () => {
						if (!connected) {
							connected = true;
							load();
						} else if (!pending) {
							pending = true;
							if (!busy) schedule(250);
						}
					}, () => {
						if (connected && !pending && !busy) schedule(6e4);
						connected = false;
					});
				};
				visible();
				document.addEventListener("visibilitychange", visible);
				return () => {
					alive = false;
					stop?.();
					refreshSession.current = () => {};
					clearTimeout(timer);
					document.removeEventListener("visibilitychange", visible);
				};
			}, [
				configured,
				enabled,
				sessionId,
				watchSessionUsage,
				config.value?.baseURL,
				config.value?.proxyURL
			]);
			const close = (restoreFocus = false) => {
				cancelHover();
				focusPanelOnPin.current = false;
				setPinned(false);
				setPreview(false);
				if (restoreFocus) focusTrigger();
			};
			(0, react.useLayoutEffect)(() => {
				if (!open) return;
				const root = rootRef.current;
				const place = () => {
					const trigger = triggerRef.current;
					if (trigger === null || typeof window === "undefined") return;
					if (root && getComputedStyle(root).display === "none") {
						close();
						return;
					}
					const rect = trigger.getBoundingClientRect();
					const width = Math.min(340, Math.max(0, window.innerWidth - 24));
					const left = Math.max(12, Math.min(window.innerWidth - width - 12, rect.left + rect.width / 2 - width / 2));
					const above = rect.top - 21;
					const below = window.innerHeight - rect.bottom - 21;
					const flip = above < 240 && below > above;
					const maxHeight = Math.max(0, Math.min(560, flip ? below : above));
					const height = Math.min(targetPanelHeight, maxHeight);
					const anchor = flip ? { top: Math.max(12, rect.bottom + 9) } : { bottom: Math.max(12, window.innerHeight - rect.top + 9) };
					setPosition({
						left,
						...anchor,
						width,
						height,
						maxHeight
					});
				};
				place();
				const observer = typeof ResizeObserver === "function" ? new ResizeObserver(place) : void 0;
				if (root) observer?.observe(root);
				window.addEventListener("resize", place);
				window.addEventListener("scroll", place, true);
				return () => {
					observer?.disconnect();
					window.removeEventListener("resize", place);
					window.removeEventListener("scroll", place, true);
				};
			}, [open, targetPanelHeight]);
			(0, react.useEffect)(() => {
				if (!open) return;
				if (pinned && focusPanelOnPin.current) {
					focusPanelOnPin.current = false;
					if (!panelRef.current?.contains(document.activeElement)) panelRef.current?.querySelector("[aria-selected=\"true\"]")?.focus({ preventScroll: true });
				}
				const key = (event) => {
					if (event.key !== "Escape") return;
					event.preventDefault();
					event.stopPropagation();
					close(pinned);
				};
				const outside = (event) => {
					const target = event.target;
					if (rootRef.current?.contains(target) || panelRef.current?.contains(target)) return;
					close(false);
				};
				document.addEventListener("keydown", key);
				document.addEventListener("pointerdown", outside);
				return () => {
					document.removeEventListener("keydown", key);
					document.removeEventListener("pointerdown", outside);
				};
			}, [open, pinned]);
			if (!enabled) return null;
			if (!configured) {
				const isLoading = credentialState.status === "loading";
				const label = isLoading ? props.t("sidebarCredentialChecking") : credentialState.status === "failed" ? props.t("sidebarCredentialRetry") : allDisabled ? props.t("poolPaused") : props.t("composerUsageUnconfigured");
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: ComposerUsage_module_css_default.root,
					ref: rootRef,
					style: themeStyle(tokens),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: ComposerUsage_module_css_default.trigger,
						"aria-label": label,
						title: label,
						"aria-busy": isLoading ? true : void 0,
						disabled: isLoading,
						onClick: () => {
							if (isLoading) return;
							if (credentialState.status === "failed") setCredentialRetry((value) => value + 1);
							else props.openSettings?.();
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GoRowIcon, {
							size: 15,
							className: ComposerUsage_module_css_default.logo
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: ComposerUsage_module_css_default.label,
							children: label
						})]
					})
				});
			}
			const openDetails = () => {
				close(true);
				if (props.openUsagePage?.(callingRef) !== true && readAnalytics) setDetails(true);
			};
			const drillBlockedTitle = (branch) => {
				if (branch.sessionId === sessionId || inspectStack.some((item) => item.id === branch.sessionId)) return props.t("composerUsageAlreadyViewing");
				if (inspectStack.length >= MAX_INSPECT_DEPTH) return formatTranslated(props.t, "composerUsageMaxDepth", { max: MAX_INSPECT_DEPTH });
			};
			const drillInto = (branch) => {
				if (branch.status === "external" || branch.status === "missing") return;
				if (drillBlockedTitle(branch) !== void 0) return;
				cancelHover();
				focusPanelOnPin.current = false;
				setPinned(true);
				setInspectStack((prev) => {
					if (prev.length >= MAX_INSPECT_DEPTH || branch.sessionId === sessionId || prev.some((item) => item.id === branch.sessionId)) return prev;
					return [...prev, {
						id: branch.sessionId,
						label: branch.name || branch.label || branch.sessionId
					}];
				});
			};
			const shownReport = activeInspect ? inspectState?.id === activeInspect.id ? inspectState.value ?? null : null : currentReport;
			const shownFailure = activeInspect ? inspectState?.id === activeInspect.id ? inspectState.error ?? null : null : currentFailure;
			const shownLoading = activeInspect ? inspectState?.id === activeInspect.id ? inspectState.loading : true : sessionLoading;
			const triggerBucket = currentReport ? currentReport.task?.total ?? fallbackBucket(currentReport) : null;
			const triggerLabel = props.t(rootHasBranches ? "composerUsageTaskLabel" : "composerUsageLabel");
			const triggerIncomplete = triggerBucket !== null && !triggerBucket.costComplete;
			const triggerSegments = rootHasBranches && currentReport ? computeShareSegments(currentReport, props.t).segments.filter((seg) => seg.weight > 0) : [];
			const refreshing = tab === "today" ? todayLoading : shownLoading;
			const panel = open && typeof document !== "undefined" ? (0, react_dom.createPortal)(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: panelRef,
				onPointerEnter: cancelHover,
				onPointerLeave: leave,
				onPointerDown: () => {
					cancelHover();
					focusPanelOnPin.current = false;
					setPinned(true);
				},
				id: panelId,
				className: ComposerUsage_module_css_default.panel,
				role: "dialog",
				"aria-label": props.t("composerUsageTitle"),
				tabIndex: -1,
				style: {
					...themeStyle(tokens),
					...position
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: ComposerUsage_module_css_default.panelHead,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ComposerUsage_module_css_default.panelBrand,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GoRowIcon, {
								size: 17,
								className: ComposerUsage_module_css_default.logo
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: props.t("composerUsageTitle") })]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ComposerUsage_module_css_default.panelHeadRight,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ComposerUsage_module_css_default.accountChip,
								title: accountName,
								children: accountName
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: ComposerUsage_module_css_default.iconButton,
								"aria-label": props.t(refreshing ? "usageRefreshing" : "composerUsageRefresh"),
								title: props.t(refreshing ? "usageRefreshing" : "composerUsageRefresh"),
								disabled: refreshing,
								onClick: () => {
									if (tab === "today") refreshToday();
									else if (activeInspect) setInspectRetry((value) => value + 1);
									else refreshSession.current();
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RefreshIcon$1, { className: ComposerUsage_module_css_default.refreshIcon })
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: ComposerUsage_module_css_default.tabs,
						role: "tablist",
						"aria-label": props.t("composerUsageTitle"),
						onKeyDown: (event) => {
							if (![
								"ArrowLeft",
								"ArrowRight",
								"Home",
								"End"
							].includes(event.key)) return;
							event.preventDefault();
							const next = event.key === "ArrowLeft" || event.key === "Home" ? "session" : "today";
							setTab(next);
							(panelRef.current?.querySelector(`[role="tab"][data-tab="${next}"]`))?.focus();
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							id: `${panelId}-tab-session`,
							type: "button",
							role: "tab",
							"data-tab": "session",
							"aria-selected": tab === "session",
							tabIndex: tab === "session" ? 0 : -1,
							onClick: () => {
								setTab("session");
							},
							children: props.t(rootHasBranches ? "composerUsageTaskLabel" : "composerUsageSessionTab")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							id: `${panelId}-tab-today`,
							type: "button",
							role: "tab",
							"data-tab": "today",
							"aria-selected": tab === "today",
							tabIndex: tab === "today" ? 0 : -1,
							onClick: () => {
								setTab("today");
							},
							children: [
								props.t("composerUsageTodayTab"),
								" ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: "UTC" })
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: ComposerUsage_module_css_default.panelBody,
						role: "tabpanel",
						"aria-labelledby": `${panelId}-tab-${tab}`,
						"aria-busy": tab === "session" ? shownLoading : todayLoading,
						children: tab === "session" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [inspectStack.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("nav", {
							className: ComposerUsage_module_css_default.breadcrumb,
							"aria-label": props.t("composerUsageBack"),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: ComposerUsage_module_css_default.crumbButton,
								onClick: () => {
									setInspectStack([]);
									setInspectState(null);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronLeft, { className: ComposerUsage_module_css_default.crumbIcon }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: props.t("composerUsageBreadcrumbRoot") })]
							}), inspectStack.map((item, index) => {
								const isLast = index === inspectStack.length - 1;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: ComposerUsage_module_css_default.crumbItem,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: ComposerUsage_module_css_default.crumbSep,
										"aria-hidden": "true",
										children: "›"
									}), isLast ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: ComposerUsage_module_css_default.crumbCurrent,
										title: item.label,
										children: item.label
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: ComposerUsage_module_css_default.crumbButton,
										title: item.label,
										onClick: () => {
											setInspectStack((prev) => prev.slice(0, index + 1));
										},
										children: item.label
									})]
								}, item.id);
							})]
						}) : null, shownFailure ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ComposerUsage_module_css_default.error,
							role: "alert",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: props.t("composerUsageUnavailable") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									if (activeInspect) setInspectRetry((value) => value + 1);
									else {
										setReport(null);
										setSessionFailure(null);
										refreshSession.current();
									}
								},
								children: props.t("composerUsageRetry")
							})]
						}) : shownReport === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: ComposerUsage_module_css_default.empty,
							role: "status",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: ComposerUsage_module_css_default.spinner }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: props.t("composerUsageLoading") })]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionPanel, {
							report: shownReport,
							onDrill: drillInto,
							drillBlockedTitle,
							t: props.t,
							locale
						})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TodayPanel, {
							report: todayReport,
							loading: todayLoading,
							failure: todayError,
							onRetry: refreshToday,
							t: props.t,
							locale
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: ComposerUsage_module_css_default.panelFoot,
						children: [props.openUsagePage || readAnalytics ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: ComposerUsage_module_css_default.details,
							onClick: openDetails,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChartIcon, { className: ComposerUsage_module_css_default.detailsIcon }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: props.t("composerUsageOpenDetails") }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronRight$1, { className: ComposerUsage_module_css_default.detailsChevron })
							]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}), tab === "session" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: props.t("composerUsageSessionSource") }) : null]
					})
				]
			}), document.body) : null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: ComposerUsage_module_css_default.root,
				ref: rootRef,
				style: themeStyle(tokens),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						ref: triggerRef,
						className: ComposerUsage_module_css_default.trigger,
						"aria-expanded": open,
						"aria-haspopup": "dialog",
						"aria-controls": open ? panelId : void 0,
						"data-stale": currentFailure ? "" : void 0,
						"data-incomplete": triggerIncomplete ? "" : void 0,
						"aria-label": `${props.t("composerUsageTitle")}: ${triggerBucket ? `${triggerLabel} ${compactNumber(triggerBucket.tokens, locale)} tok` : props.t(currentFailure ? "composerUsageUnavailable" : "composerUsageLoading")}`,
						onPointerEnter: (event) => enter(event.pointerType),
						onPointerLeave: leave,
						onFocus: (event) => {
							if (!restoringFocus.current && event.currentTarget.matches(":focus-visible")) setPreview(true);
						},
						onBlur: (event) => {
							if (!panelRef.current?.contains(event.relatedTarget)) setPreview(false);
						},
						onKeyDown: (event) => {
							if (event.key === "ArrowDown" || event.key === "ArrowUp") {
								event.preventDefault();
								cancelHover();
								focusPanelOnPin.current = true;
								setPinned(true);
							}
						},
						onClick: () => {
							cancelHover();
							if (pinned) close(true);
							else {
								focusPanelOnPin.current = true;
								setPinned(true);
							}
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GoRowIcon, {
								size: 15,
								className: ComposerUsage_module_css_default.logo
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ComposerUsage_module_css_default.label,
								children: triggerLabel
							}),
							triggerBucket ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
								className: ComposerUsage_module_css_default.value,
								children: compactNumber(triggerBucket.tokens, locale)
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ComposerUsage_module_css_default.value,
								children: currentFailure ? props.t("composerUsageUnavailable") : "…"
							}),
							triggerBucket?.costMicroCents !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: ComposerUsage_module_css_default.cost,
								title: props.t(triggerBucket.costComplete ? "composerUsageEstimateHint" : "composerUsagePartialCost"),
								children: [
									"· ≈",
									historyMoney(String(triggerBucket.costMicroCents), locale),
									triggerBucket.costComplete ? "" : "*"
								]
							}) : null,
							triggerSegments.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ComposerUsage_module_css_default.miniBar,
								"aria-hidden": "true",
								children: triggerSegments.map((seg) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
									className: seg.className,
									style: { flexGrow: seg.weight }
								}, seg.key))
							}) : null
						]
					}),
					panel,
					details && readAnalytics ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsDialog, {
						open: true,
						onClose: () => {
							setDetails(false);
							focusTrigger();
						},
						analyticsReady,
						readAnalytics,
						usageStore: props.usageStore,
						accounts,
						activeRef: callingRef,
						contextKey: identity,
						theme: appearanceTheme,
						t: props.t,
						getLocale: props.getLocale
					}) : null
				]
			});
		}
		// src/client/usage/SidebarQuota.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/usage/SidebarQuota.module.css", ".Ye_ubq_sidebarRoot{width:100%;min-width:0;display:flex}.Ye_ubq_sidebarRoot[data-wide=false]{flex:none;width:36px;min-width:36px}.Ye_ubq_sidebarCard,.Ye_ubq_sidebarIcon{box-sizing:border-box;border:1px solid var(--go-border);background:var(--go-surface);color:var(--go-text);font:inherit}.Ye_ubq_sidebarCard{border-radius:var(--go-radius-card);width:100%;min-width:0;box-shadow:var(--go-card-shadow);text-align:left;flex-direction:column;align-items:stretch;gap:10px;padding:12px 14px 8px;display:flex;position:relative;container-type:inline-size}.Ye_ubq_sidebarHead{align-items:center;gap:6px;min-width:0;display:flex}.Ye_ubq_sidebarBrand{flex:0 auto;align-items:center;gap:5px;min-width:0;display:inline-flex}.Ye_ubq_sidebarLogo{color:var(--go-accent);flex:none}.Ye_ubq_sidebarHead>strong,.Ye_ubq_sidebarTitle{text-overflow:ellipsis;min-width:0;font-family:var(--go-display-font);font-size:var(--go-fs-sm);font-weight:var(--go-display-weight);white-space:nowrap;letter-spacing:var(--go-display-tracking);color:var(--go-text);flex:0 auto;overflow:hidden}.Ye_ubq_sidebarCard[data-quota-style=compact] .Ye_ubq_sidebarTitle{max-width:74px;font-size:var(--go-fs-xs)}.Ye_ubq_sidebarHead[data-draggable]{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.Ye_ubq_sidebarHead[data-dragging]{cursor:grabbing}.Ye_ubq_sidebarHead[data-draggable]:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px;border-radius:var(--go-radius-small)}.Ye_ubq_sidebarResizeHandle{z-index:5;cursor:ew-resize;touch-action:none;background:0 0;width:8px;position:absolute;top:10px;bottom:10px}.Ye_ubq_sidebarResizeHandle[data-resize=w]{left:-4px}.Ye_ubq_sidebarResizeHandle[data-resize=e]{right:-4px}.Ye_ubq_sidebarResizeHandle:after{content:\"\";background:var(--go-accent);opacity:0;border-radius:99px;width:2px;height:28px;transition:opacity .14s,height .14s;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.Ye_ubq_sidebarResizeHandle:hover:after{opacity:.65}.Ye_ubq_sidebarFloatCard[data-resizing=w] .Ye_ubq_sidebarResizeHandle[data-resize=w]:after,.Ye_ubq_sidebarFloatCard[data-resizing=e] .Ye_ubq_sidebarResizeHandle[data-resize=e]:after{opacity:.85;height:40px}.Ye_ubq_sidebarHeadRight{align-items:center;gap:4px;min-width:0;margin-left:auto;display:inline-flex}.Ye_ubq_sidebarBadge{border:1px solid var(--go-border);border-radius:var(--go-radius-small);min-width:0;color:var(--go-muted);font-size:var(--go-fs-2xs);text-overflow:ellipsis;white-space:nowrap;background:0 0;align-items:center;gap:4px;padding:1px 5px;line-height:1.7;display:inline-flex;overflow:hidden}.Ye_ubq_sidebarBadgeText{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.Ye_ubq_sidebarPicker{min-width:0;display:inline-flex;position:relative}.Ye_ubq_sidebarPicker svg{flex:none;width:11px;height:11px}.Ye_ubq_sidebarAccountButton{cursor:pointer;font-family:inherit}.Ye_ubq_sidebarAccountButton:hover{color:var(--go-accent);border-color:var(--go-accent)}.Ye_ubq_sidebarAccountButton:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.Ye_ubq_sidebarRefresh{border-radius:var(--go-radius-small);width:26px;height:26px;color:var(--go-muted);cursor:pointer;background:0 0;border:0;flex:none;place-items:center;padding:0;display:inline-grid}.Ye_ubq_sidebarRefresh:hover:not(:disabled){color:var(--go-text);background:var(--go-surface-2)}.Ye_ubq_sidebarRefresh:disabled{opacity:.45;cursor:default}.Ye_ubq_sidebarRefresh:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}.Ye_ubq_sidebarRefresh svg{width:13px;height:13px}.Ye_ubq_sidebarFloat{border-radius:var(--go-radius-small);width:26px;height:26px;color:var(--go-muted);cursor:pointer;background:0 0;border:0;flex:none;place-items:center;padding:0;display:inline-grid}.Ye_ubq_sidebarFloat:hover{color:var(--go-text);background:var(--go-surface-2)}.Ye_ubq_sidebarFloat:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}.Ye_ubq_sidebarFloat svg{width:13px;height:13px}.Ye_ubq_sidebarSetupText{color:var(--go-muted);font-size:var(--go-fs-xs);margin:2px 0 0;line-height:18px}.Ye_ubq_sidebarSetupAction{border:1px solid var(--go-border);border-radius:var(--go-radius-control);color:var(--go-accent);font:inherit;font-size:var(--go-fs-xs);cursor:pointer;background:0 0;align-self:flex-start;padding:5px 9px;line-height:17px}.Ye_ubq_sidebarSetupAction:hover:not(:disabled){background:var(--go-surface-2);border-color:var(--go-accent)}.Ye_ubq_sidebarSetupAction:disabled{opacity:.55;cursor:default}.Ye_ubq_sidebarSetupAction:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.Ye_ubq_sidebarSetupStatus{color:var(--go-warning);font-size:var(--go-fs-2xs);margin:0;line-height:16px}.Ye_ubq_sidebarCardBody{flex-direction:column;align-items:stretch;gap:9px;min-height:0;display:flex}.Ye_ubq_sidebarStage{height:var(--go-sidebar-stage-h,222px);overscroll-behavior:contain;scrollbar-width:thin;flex-direction:column;flex:none;min-width:0;min-height:0;display:flex;overflow-y:auto}.Ye_ubq_sidebarStage[data-quota-stage=segmented]{--go-sidebar-stage-h:222px}.Ye_ubq_sidebarStage[data-quota-stage=gauge]{--go-sidebar-stage-h:214px}.Ye_ubq_sidebarStage[data-quota-stage=compact]{--go-sidebar-stage-h:168px}.Ye_ubq_sidebarCard[data-floating]{border-color:var(--go-border-elevated);box-shadow:var(--go-shadow);max-height:var(--sidebar-quota-max-height,calc(100vh - 24px))}.Ye_ubq_sidebarCard[data-floating] .Ye_ubq_sidebarHead{flex:none}.Ye_ubq_sidebarCard[data-floating] .Ye_ubq_sidebarCardBody{overscroll-behavior:contain;scrollbar-width:thin;flex:auto;min-height:0;overflow-y:auto}.Ye_ubq_sidebarCard[data-floating] .Ye_ubq_sidebarStage{flex:0 1 var(--go-sidebar-stage-h,222px);max-height:var(--go-sidebar-stage-h,222px)}.Ye_ubq_sidebarCard[data-floating] .Ye_ubq_sidebarTitle{text-overflow:ellipsis;flex:0 auto;min-width:0;overflow:hidden}.Ye_ubq_sidebarCard[data-floating] .Ye_ubq_sidebarSetupAction{box-sizing:border-box;white-space:normal;overflow-wrap:anywhere;max-width:100%}.Ye_ubq_sidebarIconIdle{color:var(--go-muted)}.Ye_ubq_sidebarFloatLayer{z-index:30;pointer-events:none;position:fixed;inset:0}.Ye_ubq_sidebarFloatCard{width:320px;max-width:calc(100vw - 24px);max-height:var(--sidebar-quota-max-height);transform:translateY(min(0px, calc(var(--sidebar-quota-bottom-room) - 100%)));pointer-events:auto}.Ye_ubq_sidebarFloatCard[data-collapsed]{width:auto}.Ye_ubq_sidebarFloatCard .Ye_ubq_sidebarRoot{width:100%}.Ye_ubq_sidebarFloatCard[data-collapsed] .Ye_ubq_sidebarRoot{width:auto}.Ye_ubq_sidebarCompactPill{box-sizing:border-box;border:1px solid var(--go-border-strong);border-radius:var(--go-radius-pill);background:var(--go-surface);max-width:100%;color:var(--go-text);box-shadow:var(--go-shadow);font-size:var(--go-fs-xs);white-space:nowrap;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none;align-items:center;gap:7px;padding:5px 6px 5px 11px;line-height:1.4;display:inline-flex}.Ye_ubq_sidebarCompactPill[data-dragging]{cursor:grabbing}.Ye_ubq_sidebarCompactPill:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.Ye_ubq_sidebarCompactTitle{font-family:var(--go-display-font);font-size:var(--go-fs-xs);font-weight:var(--go-display-weight);color:var(--go-text)}.Ye_ubq_sidebarCompactReading{font-family:var(--go-font);font-variant-numeric:tabular-nums;letter-spacing:-.01em;flex:none}.Ye_ubq_sidebarCompactMuted{color:var(--go-muted);font-size:var(--go-fs-xs)}.Ye_ubq_sidebarCompactAccount{text-overflow:ellipsis;max-width:84px;color:var(--go-muted);font-size:var(--go-fs-2xs);overflow:hidden}.Ye_ubq_sidebarCompactAction{border:1px solid var(--go-border);border-radius:var(--go-radius-small);color:var(--go-accent);font:inherit;font-size:var(--go-fs-2xs);cursor:pointer;background:0 0;padding:2px 7px;line-height:1.4}.Ye_ubq_sidebarCompactAction:hover:not(:disabled){background:var(--go-surface-2);border-color:var(--go-accent)}.Ye_ubq_sidebarCompactAction:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}.Ye_ubq_sidebarCompactActions{border-left:1px solid var(--go-border);align-items:center;gap:4px;margin-left:2px;padding-left:5px;display:inline-flex}.Ye_ubq_sidebarAccountGroup{align-items:stretch;min-width:0;display:inline-flex}.Ye_ubq_sidebarAccountGroup[data-split]{border:1px solid var(--go-border);border-radius:var(--go-radius-small);overflow:hidden}.Ye_ubq_sidebarAccountGroup[data-split] .Ye_ubq_sidebarAccountButton{border:0;border-radius:0}.Ye_ubq_sidebarAccountGroup[data-split] .Ye_ubq_sidebarAccountButton:hover{background:var(--go-surface-2);color:var(--go-text)}.Ye_ubq_sidebarAccountGroup[data-split] .Ye_ubq_sidebarAccountButton:focus-visible{outline-offset:-2px}.Ye_ubq_sidebarBadgeTag{background:var(--go-accent-soft);color:color-mix(in srgb, var(--go-text) 80%, var(--go-muted));font-size:var(--go-fs-2xs);letter-spacing:.02em;border-radius:3px;flex:none;padding:0 4px;line-height:15px}.Ye_ubq_sidebarReturn{border:0;border-left:1px solid var(--go-border);width:26px;min-height:26px;color:var(--go-text);cursor:pointer;background:0 0;flex:none;place-items:center;padding:0;display:inline-grid}.Ye_ubq_sidebarReturn:hover{background:var(--go-surface-2);color:var(--go-accent)}.Ye_ubq_sidebarReturn:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:-2px}.Ye_ubq_sidebarReturn svg{width:12px;height:12px}.Ye_ubq_sidebarPickerMenu{z-index:10;box-sizing:border-box;border:1px solid var(--go-border-strong);border-radius:var(--go-radius-popover);background:var(--go-surface);width:max-content;min-width:min(232px,100vw - 24px);max-width:min(300px,100vw - 24px);max-height:calc(100vh - 24px);box-shadow:var(--go-shadow);grid-template-rows:auto minmax(0,1fr);gap:6px;padding:8px;display:grid;position:absolute;inset:0 auto auto 0}.Ye_ubq_sidebarPickerMenu[data-fixed]{z-index:1100;font-family:var(--go-font);position:fixed;inset:auto}.Ye_ubq_sidebarPickerMenu input{box-sizing:border-box;border:1px solid var(--go-border);border-radius:var(--go-radius-control);background:var(--go-surface-2);width:100%;min-width:0;color:var(--go-text);font:inherit;font-size:var(--go-fs-xs);padding:6px 8px}.Ye_ubq_sidebarPickerOptions{overscroll-behavior:contain;gap:2px;max-height:min(216px,35vh);display:grid;overflow-y:auto}.Ye_ubq_sidebarPickerOptions button{border-radius:var(--go-radius-option);width:100%;min-height:32px;color:var(--go-text);font:inherit;font-size:var(--go-fs-xs);text-align:left;cursor:pointer;background:0 0;border:0;grid-template-columns:22px minmax(0,1fr) auto 13px;align-items:center;gap:6px;padding:4px 6px;display:grid}.Ye_ubq_sidebarPickerOptions button:hover{background:var(--go-surface-2)}.Ye_ubq_sidebarPickerOptions [aria-pressed=true]{background:var(--go-accent-soft)}.Ye_ubq_sidebarPickerOptions svg{width:13px;height:13px}.Ye_ubq_sidebarPickerRank,.Ye_ubq_sidebarNoAccounts{color:var(--go-muted);font-size:var(--go-fs-2xs)}.Ye_ubq_sidebarNoAccounts{padding:6px}.Ye_ubq_sidebarPickerMain{color:var(--go-accent);font-size:var(--go-fs-2xs)}.Ye_ubq_sidebarPickerMenu button:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:-2px}.Ye_ubq_sidebarPickerMenu input:focus-visible{border-color:var(--go-border-strong);box-shadow:0 0 0 3px color-mix(in srgb, var(--go-muted) 18%, transparent);outline:none}.Ye_ubq_sidebarFoot{border-top:1px solid var(--go-border-subtle);flex:none;align-items:center;gap:6px;min-height:30px;padding:4px 0 0;display:flex}.Ye_ubq_sidebarStatus{border-radius:var(--go-radius-small);background:color-mix(in srgb, var(--go-warning) 15%, transparent);color:var(--go-warning);font-size:var(--go-fs-2xs);white-space:nowrap;flex:none;margin-left:auto;padding:1px 6px;line-height:1.45}.Ye_ubq_sidebarHistory{min-width:0;min-height:26px;color:var(--go-muted);font:inherit;font-size:var(--go-fs-xs);text-align:left;cursor:pointer;background:0 0;border:0;flex:auto;align-items:center;gap:7px;padding:0;display:flex}.Ye_ubq_sidebarHistory span{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}.Ye_ubq_sidebarHistory>svg:first-child{color:var(--go-accent);flex:none}.Ye_ubq_sidebarHistory:hover{color:var(--go-text)}.Ye_ubq_sidebarHistory:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px;border-radius:var(--go-radius-small)}.Ye_ubq_sidebarIcon{border-radius:var(--go-radius-control);width:36px;min-width:36px;height:36px;color:var(--go-accent);place-items:center;padding:0;display:grid}button.Ye_ubq_sidebarIcon{cursor:pointer}button.Ye_ubq_sidebarIcon:hover{background:var(--go-surface-2);border-color:var(--go-accent)}button.Ye_ubq_sidebarIcon:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.Ye_ubq_sidebarIcon svg{width:17px;height:17px}@media (prefers-reduced-motion:reduce){.Ye_ubq_sidebarResizeHandle:after,.Ye_ubq_sidebarGaugeArc,.Ye_ubq_sidebarTabs button,.Ye_ubq_sidebarBottomNav button,.Ye_ubq_sidebarQuickTabs button,.Ye_ubq_sidebarTrendMetrics button,.Ye_ubq_sidebarTrendBar i,.Ye_ubq_sidebarTrendZero{transition:none}}.Ye_ubq_poolCard{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);flex-direction:column;flex:none;gap:5px;min-width:0;padding:6px 9px;display:flex}.Ye_ubq_poolHead{justify-content:space-between;align-items:center;gap:6px;min-width:0;line-height:1.25;display:flex}.Ye_ubq_poolLabel{align-items:center;gap:5px;min-width:0;display:inline-flex}.Ye_ubq_poolLabel strong{text-overflow:ellipsis;white-space:nowrap;font-size:var(--go-fs-2xs);color:var(--go-muted);font-weight:500;overflow:hidden}.Ye_ubq_poolDot{background:var(--go-success);border-radius:50%;flex:none;width:6px;height:6px}.Ye_ubq_poolDot[data-tone=warn]{background:var(--go-warning)}.Ye_ubq_poolDot[data-tone=limited]{background:var(--go-danger)}.Ye_ubq_poolCount{background:color-mix(in srgb, var(--go-success) 14%, transparent);color:var(--go-success);font-family:var(--go-number-font);font-variant-numeric:tabular-nums;white-space:nowrap;border-radius:99px;flex:none;padding:0 5px;font-size:10px;line-height:15px}.Ye_ubq_poolCount[data-tone=warn]{background:color-mix(in srgb, var(--go-warning) 16%, transparent);color:var(--go-warning)}.Ye_ubq_poolCount[data-tone=limited]{background:color-mix(in srgb, var(--go-danger) 16%, transparent);color:var(--go-danger)}.Ye_ubq_poolMetrics{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;min-width:0;display:grid}.Ye_ubq_poolMetric{flex-direction:column;gap:3px;min-width:0;display:flex}.Ye_ubq_poolMetricTop{justify-content:space-between;align-items:baseline;gap:3px;min-width:0;line-height:1.2;display:flex}.Ye_ubq_poolMetricName,.Ye_ubq_poolMetricShort{text-overflow:ellipsis;white-space:nowrap;color:var(--go-muted-soft);font-size:10.5px;overflow:hidden}.Ye_ubq_poolMetricShort{display:none}.Ye_ubq_poolMetricTop strong{font-family:var(--go-number-font);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;color:var(--go-text);flex:none;font-weight:600}.Ye_ubq_poolMetricTop strong[data-level=high],.Ye_ubq_poolCompactItem[data-level=high] b{color:var(--go-warning)}.Ye_ubq_poolMetricTop strong[data-level=limited],.Ye_ubq_poolCompactItem[data-level=limited] b{color:var(--go-danger)}.Ye_ubq_poolBar{background:var(--go-track);border-radius:99px;width:100%;height:3px;display:block;overflow:clip}.Ye_ubq_poolBarFill{background:var(--go-accent);border-radius:99px;height:100%;display:block}.Ye_ubq_poolBarFill[data-tier=weekly]{background:var(--go-success)}.Ye_ubq_poolBarFill[data-tier=monthly]{background:var(--go-quota-monthly)}.Ye_ubq_poolBarFill[data-level=high]{background:var(--go-warning)}.Ye_ubq_poolBarFill[data-level=limited]{background:var(--go-danger)}.Ye_ubq_poolCompact{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-small);background:var(--go-surface-sunken);min-width:0;font-size:var(--go-fs-2xs);flex:none;justify-content:space-between;align-items:center;gap:6px;padding:4px 8px;line-height:1.3;display:flex}.Ye_ubq_poolCompactHead{align-items:center;gap:4px;min-width:0;display:inline-flex}.Ye_ubq_poolCompactLabel{text-overflow:ellipsis;white-space:nowrap;color:var(--go-muted);font-weight:500;overflow:hidden}.Ye_ubq_poolCompactValues{font-family:var(--go-number-font);font-variant-numeric:tabular-nums;flex:none;align-items:center;gap:7px;display:inline-flex}.Ye_ubq_poolCompactItem{align-items:center;gap:3px;display:inline-flex}.Ye_ubq_poolCompactItem b{font-size:var(--go-fs-2xs);color:var(--go-text);font-weight:600}.Ye_ubq_poolCompactDot{background:var(--go-accent);border-radius:50%;flex:none;width:5px;height:5px}.Ye_ubq_poolCompactDot[data-tier=weekly]{background:var(--go-success)}.Ye_ubq_poolCompactDot[data-tier=monthly]{background:var(--go-quota-monthly)}.Ye_ubq_poolCompactDot[data-level=high]{background:var(--go-warning)}.Ye_ubq_poolCompactDot[data-level=limited]{background:var(--go-danger)}.Ye_ubq_srOnly{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.Ye_ubq_sidebarTabs{border:1px solid var(--go-border);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);flex:none;align-items:center;gap:2px;padding:3px;display:flex}.Ye_ubq_sidebarBottomNav{border-top:1px solid var(--go-border-subtle);background:0 0;flex:none;align-items:center;gap:6px;padding:7px 0 0;display:flex}.Ye_ubq_sidebarTabs button{border-radius:calc(var(--go-radius-control) - 3px);min-width:0;min-height:27px;color:var(--go-muted);font:inherit;font-size:var(--go-fs-xs);cursor:pointer;background:0 0;border:1px solid #0000;flex:1;justify-content:center;align-items:center;gap:5px;padding:0 8px;line-height:1.35;transition:background .12s,color .12s,border-color .12s;display:inline-flex}.Ye_ubq_sidebarTabs button:hover:not([aria-selected=true]){color:var(--go-text)}.Ye_ubq_sidebarTabs button[aria-selected=true]{color:var(--go-text);background:var(--go-surface-3);border-color:var(--go-border-elevated);box-shadow:var(--go-tile-shadow);font-weight:600}.Ye_ubq_sidebarBottomNav button{border-radius:var(--go-radius-option);min-width:0;min-height:29px;color:var(--go-muted);font:inherit;font-size:var(--go-fs-xs);cursor:pointer;background:0 0;border:1px solid #0000;flex:1;justify-content:center;align-items:center;gap:5px;padding:0 8px;line-height:1.35;transition:background .12s,color .12s,border-color .12s;display:inline-flex}.Ye_ubq_sidebarBottomNav button:hover:not([aria-selected=true]){color:var(--go-text);background:var(--go-surface-2)}.Ye_ubq_sidebarBottomNav button[aria-selected=true]{color:var(--go-accent);background:var(--go-accent-soft);border-color:color-mix(in srgb, var(--go-accent) 26%, transparent);font-weight:600}.Ye_ubq_sidebarTabs .Ye_ubq_icon,.Ye_ubq_sidebarBottomNav .Ye_ubq_icon{width:13px;height:13px}.Ye_ubq_sidebarTabs button[aria-selected=true] .Ye_ubq_icon,.Ye_ubq_sidebarBottomNav button[aria-selected=true] .Ye_ubq_icon{color:var(--go-accent)}.Ye_ubq_sidebarTabs button:focus-visible,.Ye_ubq_sidebarBottomNav button:focus-visible,.Ye_ubq_sidebarQuickTabs button:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}.Ye_ubq_sidebarQuotaPage,.Ye_ubq_sidebarTrendPage{flex-direction:column;flex:auto;gap:7px;min-width:0;min-height:0;display:flex}.Ye_ubq_sidebarQuotaLines{flex-direction:column;flex:auto;justify-content:center;gap:8px;min-width:0;min-height:0;display:flex}.Ye_ubq_sidebarQuotaLine{flex-direction:column;gap:4px;min-width:0;display:flex}.Ye_ubq_sidebarQuotaLineHead{align-items:baseline;gap:6px;min-width:0;line-height:1.4;display:flex}.Ye_ubq_sidebarWindowLabel{color:var(--go-text);font-size:var(--go-fs-xs);flex:none;font-weight:500}.Ye_ubq_sidebarResetText{text-overflow:ellipsis;white-space:nowrap;text-align:right;min-width:0;color:var(--go-muted-soft);font-size:var(--go-fs-2xs);flex:1;overflow:hidden}.Ye_ubq_sidebarQuotaPercent{text-align:right;min-width:36px;font-family:var(--go-number-font);font-size:var(--go-fs-sm);font-variant-numeric:tabular-nums;color:var(--go-text);flex:none;font-weight:600}.Ye_ubq_sidebarQuotaPercent[data-level=high],.Ye_ubq_sidebarCompactRow b[data-level=high]{color:var(--go-warning)}.Ye_ubq_sidebarQuotaPercent[data-level=limited],.Ye_ubq_sidebarCompactRow b[data-level=limited]{color:var(--go-danger)}.Ye_ubq_sidebarQuotaLine progress{appearance:none;background:var(--go-track);border:0;border-radius:99px;width:100%;min-width:0;height:6px;display:block;overflow:clip}.Ye_ubq_sidebarCompactRow progress{appearance:none;background:var(--go-track);border:0;border-radius:99px;width:100%;min-width:0;height:5px;display:block;overflow:clip}.Ye_ubq_sidebarQuotaLine progress::-webkit-progress-bar{background:0 0;border-radius:99px}.Ye_ubq_sidebarCompactRow progress::-webkit-progress-bar{background:0 0;border-radius:99px}.Ye_ubq_sidebarQuotaLine progress::-webkit-progress-value,.Ye_ubq_sidebarCompactRow progress::-webkit-progress-value{background:var(--go-progress,var(--go-accent));border-radius:99px}.Ye_ubq_sidebarQuotaLine progress::-moz-progress-bar,.Ye_ubq_sidebarCompactRow progress::-moz-progress-bar{background:var(--go-progress,var(--go-accent));border-radius:99px}.Ye_ubq_sidebarQuotaLine progress[data-level=high],.Ye_ubq_sidebarCompactRow progress[data-level=high]{--go-progress:var(--go-warning)}.Ye_ubq_sidebarQuotaLine progress[data-level=limited],.Ye_ubq_sidebarCompactRow progress[data-level=limited]{--go-progress:var(--go-danger)}.Ye_ubq_sidebarForecast{--forecast-tone:var(--go-success);border:1px solid color-mix(in srgb, var(--forecast-tone) 28%, var(--go-border));border-radius:var(--go-radius-control);background:color-mix(in srgb, var(--forecast-tone) 9%, var(--go-surface-sunken));flex:none;justify-content:space-between;align-items:center;gap:10px;min-width:0;padding:7px 10px;display:flex}.Ye_ubq_sidebarForecast[data-state=risk]{--forecast-tone:var(--go-warning)}.Ye_ubq_sidebarForecast[data-state=limited]{--forecast-tone:var(--go-danger)}.Ye_ubq_sidebarForecast[data-state=pending]{--forecast-tone:var(--go-muted)}.Ye_ubq_sidebarForecastCopy{flex-direction:column;gap:1px;min-width:0;line-height:1.3;display:flex}.Ye_ubq_sidebarForecastTop{flex-wrap:nowrap;align-items:baseline;gap:6px;min-width:0;display:flex}.Ye_ubq_sidebarForecastTitle{color:var(--go-muted);font-size:var(--go-fs-2xs);white-space:nowrap;flex:none}.Ye_ubq_sidebarForecastCopy strong{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--go-text);font-family:var(--go-number-font);font-size:var(--go-fs-sm);letter-spacing:-.02em;font-variant-numeric:tabular-nums;font-weight:650;overflow:hidden}.Ye_ubq_sidebarForecast[data-state=risk] .Ye_ubq_sidebarForecastCopy strong{color:var(--go-warning)}.Ye_ubq_sidebarForecast[data-state=limited] .Ye_ubq_sidebarForecastCopy strong{color:var(--go-danger)}.Ye_ubq_sidebarForecastCopy small{text-overflow:ellipsis;white-space:nowrap;color:var(--go-muted);font-size:var(--go-fs-2xs);overflow:hidden}.Ye_ubq_sidebarForecastSpark{flex:none;width:60px;height:26px;display:block;overflow:visible}.Ye_ubq_sidebarForecastCap{stroke:var(--go-border)}.Ye_ubq_sidebarForecastActual{stroke:var(--forecast-tone)}.Ye_ubq_sidebarForecastProjected{stroke:var(--forecast-tone);opacity:.75}.Ye_ubq_sidebarForecastDot{fill:var(--forecast-tone)}.Ye_ubq_sidebarForecastSparkRisk .Ye_ubq_sidebarForecastCap{stroke:var(--go-warning);opacity:.6}.Ye_ubq_sidebarForecastSparkLimited .Ye_ubq_sidebarForecastCap{stroke:var(--go-danger);opacity:.6}.Ye_ubq_sidebarForecastSparkPending .Ye_ubq_sidebarForecastProjected{opacity:.48}.Ye_ubq_sidebarForecastCompact{padding:5px 9px}.Ye_ubq_sidebarForecastCompact .Ye_ubq_sidebarForecastCopy strong{font-size:var(--go-fs-sm)}.Ye_ubq_sidebarForecastCompact .Ye_ubq_sidebarForecastSpark{width:50px;height:22px}.Ye_ubq_sidebarGaugeArea{flex:auto;grid-template-columns:minmax(82px,40%) minmax(0,1fr);align-items:center;gap:12px;min-height:0;padding:0;display:grid}.Ye_ubq_sidebarGaugeRing{aspect-ratio:1;place-items:center;width:100%;max-width:92px;margin:0 auto;display:grid;position:relative}.Ye_ubq_sidebarGaugeSvg{width:100%;height:100%;display:block;transform:rotate(-90deg)}.Ye_ubq_sidebarGaugeTrack{fill:none;stroke:var(--go-track);stroke-width:8px}.Ye_ubq_sidebarGaugeArc{fill:none;stroke:var(--go-quota-monthly,var(--go-accent-2));stroke-width:8px;stroke-linecap:round;transition:stroke-dashoffset .25s,stroke .18s}.Ye_ubq_sidebarGaugeArc[data-level=high]{stroke:var(--go-warning)}.Ye_ubq_sidebarGaugeArc[data-level=limited]{stroke:var(--go-danger)}.Ye_ubq_sidebarGaugeCenter{flex-direction:column;align-items:center;line-height:1.15;display:flex;position:absolute}.Ye_ubq_sidebarGaugeCenter small{color:var(--go-muted);font-size:var(--go-fs-2xs)}.Ye_ubq_sidebarGaugeCenter strong{font-family:var(--go-number-font);letter-spacing:-.04em;font-variant-numeric:tabular-nums;color:var(--go-text);font-size:20px;font-weight:650}.Ye_ubq_sidebarGaugeCenter strong[data-level=high]{color:var(--go-warning)}.Ye_ubq_sidebarGaugeCenter strong[data-level=limited]{color:var(--go-danger)}.Ye_ubq_sidebarGaugeRows{flex-direction:column;gap:7px;min-width:0;display:flex}.Ye_ubq_sidebarCycleText{text-overflow:ellipsis;white-space:nowrap;color:var(--go-muted-soft);font-size:var(--go-fs-2xs);overflow:hidden}.Ye_ubq_sidebarGaugeArea .Ye_ubq_sidebarQuotaLine progress{height:5px}.Ye_ubq_sidebarCompactRows{flex-direction:column;flex:auto;justify-content:center;gap:7px;min-width:0;min-height:0;display:flex}.Ye_ubq_sidebarCompactRow{min-width:0;font-size:var(--go-fs-2xs);grid-template-columns:40px minmax(0,1fr) 34px 48px;align-items:center;gap:7px;display:grid}.Ye_ubq_sidebarCompactRow .Ye_ubq_sidebarWindowLabel{color:var(--go-muted);font-size:var(--go-fs-2xs);font-weight:400}.Ye_ubq_sidebarCompactRow b{text-align:right;font-family:var(--go-number-font);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;color:var(--go-text);font-weight:600}.Ye_ubq_sidebarCompactRow small{text-overflow:ellipsis;white-space:nowrap;text-align:right;color:var(--go-muted-soft);overflow:hidden}.Ye_ubq_sidebarQuickTabs{border:1px solid var(--go-border);border-radius:var(--go-radius-small);background:var(--go-surface-sunken);align-items:center;gap:1px;padding:2px;display:inline-flex}.Ye_ubq_sidebarQuickTabs button{width:22px;height:20px;color:var(--go-muted);cursor:pointer;background:0 0;border:1px solid #0000;border-radius:3px;place-items:center;padding:0;transition:background .12s,color .12s,border-color .12s;display:grid}.Ye_ubq_sidebarQuickTabs button:hover:not([aria-selected=true]){color:var(--go-text)}.Ye_ubq_sidebarQuickTabs button[aria-selected=true]{color:var(--go-accent);background:var(--go-surface-3);border-color:var(--go-border-elevated);box-shadow:var(--go-tile-shadow)}.Ye_ubq_sidebarQuickTabs .Ye_ubq_icon{width:12px;height:12px}.Ye_ubq_sidebarTrend{flex-direction:column;flex:auto;gap:7px;min-width:0;min-height:0;display:flex}.Ye_ubq_sidebarTrend[data-compact]{gap:6px}.Ye_ubq_sidebarTrendHead{flex:none;justify-content:space-between;align-items:center;gap:8px;min-width:0;display:flex}.Ye_ubq_sidebarTrendHead>strong{text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:var(--go-fs-xs);font-weight:600;overflow:hidden}.Ye_ubq_sidebarTrendHead small{color:var(--go-muted);font-size:var(--go-fs-2xs);font-weight:400}.Ye_ubq_sidebarTrendRanges{border:1px solid var(--go-border);border-radius:var(--go-radius-small);background:var(--go-surface-sunken);flex:none;gap:1px;padding:2px;display:inline-flex}.Ye_ubq_sidebarTrendRanges button{min-height:22px;color:var(--go-muted);font:inherit;font-size:var(--go-fs-2xs);cursor:pointer;background:0 0;border:1px solid #0000;border-radius:3px;padding:0 7px}.Ye_ubq_sidebarTrendRanges button:hover:not([aria-pressed=true]){color:var(--go-text)}.Ye_ubq_sidebarTrendRanges button[aria-pressed=true]{color:var(--go-text);background:var(--go-surface-3);border-color:var(--go-border-elevated);box-shadow:var(--go-tile-shadow);font-weight:600}.Ye_ubq_sidebarTrendRanges button:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}.Ye_ubq_sidebarTrendMetrics{flex:none;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;display:grid}.Ye_ubq_sidebarTrendMetrics button{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-option);background:var(--go-surface-sunken);min-width:0;color:var(--go-muted);font:inherit;text-align:left;cursor:pointer;flex-direction:column;align-items:flex-start;gap:1px;padding:5px 7px;transition:border-color .12s,background .12s;display:flex}.Ye_ubq_sidebarTrendMetrics[data-compact] button{border-radius:var(--go-radius-small);text-align:center;flex-direction:row;justify-content:center;align-items:center;min-height:26px;padding:0 6px}.Ye_ubq_sidebarTrendMetrics[data-compact] button[aria-pressed=true]{font-weight:600}.Ye_ubq_sidebarTrendMetrics button:hover:not([aria-pressed=true]){border-color:var(--go-border-elevated)}.Ye_ubq_sidebarTrendMetrics button[aria-pressed=true]{color:var(--go-accent);background:var(--go-accent-soft);border-color:color-mix(in srgb, var(--go-accent) 44%, var(--go-border))}.Ye_ubq_sidebarTrendMetrics button:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}.Ye_ubq_sidebarTrendMetrics span{font-size:var(--go-fs-2xs);white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.Ye_ubq_sidebarTrendMetrics strong{text-overflow:ellipsis;white-space:nowrap;max-width:100%;color:var(--go-text);font-family:var(--go-number-font);font-size:var(--go-fs-xs);font-variant-numeric:tabular-nums;letter-spacing:-.02em;font-weight:600;overflow:hidden}.Ye_ubq_sidebarTrendBars{border-bottom:1px solid var(--go-border-subtle);flex:auto;align-items:flex-end;gap:3px;min-height:44px;padding:4px 1px 0;display:flex}.Ye_ubq_sidebarTrendBar{cursor:pointer;background:0 0;border:0;border-radius:3px;flex:1;justify-content:center;align-items:flex-end;min-width:0;height:100%;padding:0 0 2px;display:flex}.Ye_ubq_sidebarTrendBar:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:-1px}.Ye_ubq_sidebarTrendBar i{background:var(--go-accent);width:100%;min-height:0;opacity:var(--go-chart-bar-opacity,.88);border-radius:2px 2px 0 0;transition:opacity .12s;display:block}.Ye_ubq_sidebarTrendBar:not([data-latest]):not([data-active]) i{opacity:calc(var(--go-chart-bar-opacity,.88) * .82)}.Ye_ubq_sidebarTrendBar:hover i,.Ye_ubq_sidebarTrendBar[data-active] i{opacity:1}.Ye_ubq_sidebarTrendZero{background:var(--go-border-strong);opacity:.6;border-radius:99px;width:4px;height:4px;transition:transform .12s,background .12s,opacity .12s;display:block}.Ye_ubq_sidebarTrendBar:hover .Ye_ubq_sidebarTrendZero,.Ye_ubq_sidebarTrendBar[data-active] .Ye_ubq_sidebarTrendZero{background:var(--go-accent);opacity:1;transform:scale(1.25)}.Ye_ubq_sidebarTrendPlot{border-bottom:1px solid var(--go-border-subtle);flex:auto;min-width:0;min-height:44px;display:block;position:relative}.Ye_ubq_sidebarTrendPlot svg{width:100%;height:100%;display:block;overflow:visible}.Ye_ubq_sidebarTrendArea{stroke:none}.Ye_ubq_sidebarTrendLine{fill:none;stroke:var(--go-accent);stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}.Ye_ubq_sidebarTrendDot{background:var(--go-accent);border:1.5px solid var(--go-surface);width:7px;height:7px;box-shadow:0 0 0 2px color-mix(in srgb, var(--go-accent) 24%, transparent);pointer-events:none;border-radius:50%;position:absolute;transform:translate(-50%,-50%)}.Ye_ubq_sidebarTrendHits{display:flex;position:absolute;inset:0}.Ye_ubq_sidebarTrendHits button{cursor:crosshair;background:0 0;border:0;flex:1;min-width:0;height:100%;padding:0}.Ye_ubq_sidebarTrendHits button:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:-1px}.Ye_ubq_sidebarTrendAxis{color:var(--go-muted-soft);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;flex:none;justify-content:space-between;gap:8px;display:flex}.Ye_ubq_sidebarTrendFoot{color:var(--go-muted);font-family:var(--go-number-font);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;flex:none;justify-content:space-between;gap:8px;display:flex}.Ye_ubq_sidebarTrendFoot strong{color:var(--go-text);font-weight:600}.Ye_ubq_sidebarTrendState{border:1px dashed var(--go-border-subtle);border-radius:var(--go-radius-control);min-height:60px;color:var(--go-muted);font-size:var(--go-fs-xs);text-align:center;flex:auto;justify-content:center;align-items:center;gap:8px;padding:8px 10px;display:flex}.Ye_ubq_sidebarTrendState button{border:1px solid var(--go-border);border-radius:var(--go-radius-small);color:var(--go-accent);font:inherit;font-size:var(--go-fs-2xs);cursor:pointer;background:0 0;flex:none;padding:3px 8px}.Ye_ubq_sidebarTrendState button:hover{background:var(--go-surface-2)}@container (width<=290px){.Ye_ubq_sidebarTitle{font-size:var(--go-fs-xs);max-width:66px}.Ye_ubq_sidebarGaugeArea{grid-template-columns:minmax(74px,38%) minmax(0,1fr);gap:9px}.Ye_ubq_sidebarGaugeCenter strong{font-size:18px}.Ye_ubq_sidebarCompactRow{grid-template-columns:36px minmax(0,1fr) 30px 40px;gap:5px}.Ye_ubq_sidebarForecastCopy strong{font-size:var(--go-fs-sm)}.Ye_ubq_sidebarForecastSpark{width:46px;height:22px}.Ye_ubq_sidebarTabs button,.Ye_ubq_sidebarBottomNav button{padding:0 5px}.Ye_ubq_poolMetricName{display:none}.Ye_ubq_poolMetricShort{display:inline}.Ye_ubq_poolMetrics{gap:6px}.Ye_ubq_poolCompactValues{gap:5px}}div:has(>[data-slot=\"sidebar.footer.action\"]>[data-plugin=dsh-opencode-go] .Ye_ubq_sidebarRoot){flex-wrap:wrap;row-gap:4px}[data-slot=\"sidebar.footer.action\"] [data-plugin=dsh-opencode-go]>.Ye_ubq_sidebarRoot{flex:none}");
		var SidebarQuota_module_css_default = {
			"icon": "Ye_ubq_icon",
			"poolBar": "Ye_ubq_poolBar",
			"poolBarFill": "Ye_ubq_poolBarFill",
			"poolCard": "Ye_ubq_poolCard",
			"poolCompact": "Ye_ubq_poolCompact",
			"poolCompactDot": "Ye_ubq_poolCompactDot",
			"poolCompactHead": "Ye_ubq_poolCompactHead",
			"poolCompactItem": "Ye_ubq_poolCompactItem",
			"poolCompactLabel": "Ye_ubq_poolCompactLabel",
			"poolCompactValues": "Ye_ubq_poolCompactValues",
			"poolCount": "Ye_ubq_poolCount",
			"poolDot": "Ye_ubq_poolDot",
			"poolHead": "Ye_ubq_poolHead",
			"poolLabel": "Ye_ubq_poolLabel",
			"poolMetric": "Ye_ubq_poolMetric",
			"poolMetricName": "Ye_ubq_poolMetricName",
			"poolMetricShort": "Ye_ubq_poolMetricShort",
			"poolMetricTop": "Ye_ubq_poolMetricTop",
			"poolMetrics": "Ye_ubq_poolMetrics",
			"sidebarAccountButton": "Ye_ubq_sidebarAccountButton",
			"sidebarAccountGroup": "Ye_ubq_sidebarAccountGroup",
			"sidebarBadge": "Ye_ubq_sidebarBadge",
			"sidebarBadgeTag": "Ye_ubq_sidebarBadgeTag",
			"sidebarBadgeText": "Ye_ubq_sidebarBadgeText",
			"sidebarBottomNav": "Ye_ubq_sidebarBottomNav",
			"sidebarBrand": "Ye_ubq_sidebarBrand",
			"sidebarCard": "Ye_ubq_sidebarCard",
			"sidebarCardBody": "Ye_ubq_sidebarCardBody",
			"sidebarCompactAccount": "Ye_ubq_sidebarCompactAccount",
			"sidebarCompactAction": "Ye_ubq_sidebarCompactAction",
			"sidebarCompactActions": "Ye_ubq_sidebarCompactActions",
			"sidebarCompactMuted": "Ye_ubq_sidebarCompactMuted",
			"sidebarCompactPill": "Ye_ubq_sidebarCompactPill",
			"sidebarCompactReading": "Ye_ubq_sidebarCompactReading",
			"sidebarCompactRow": "Ye_ubq_sidebarCompactRow",
			"sidebarCompactRows": "Ye_ubq_sidebarCompactRows",
			"sidebarCompactTitle": "Ye_ubq_sidebarCompactTitle",
			"sidebarCycleText": "Ye_ubq_sidebarCycleText",
			"sidebarFloat": "Ye_ubq_sidebarFloat",
			"sidebarFloatCard": "Ye_ubq_sidebarFloatCard",
			"sidebarFloatLayer": "Ye_ubq_sidebarFloatLayer",
			"sidebarFoot": "Ye_ubq_sidebarFoot",
			"sidebarForecast": "Ye_ubq_sidebarForecast",
			"sidebarForecastActual": "Ye_ubq_sidebarForecastActual",
			"sidebarForecastCap": "Ye_ubq_sidebarForecastCap",
			"sidebarForecastCompact": "Ye_ubq_sidebarForecastCompact",
			"sidebarForecastCopy": "Ye_ubq_sidebarForecastCopy",
			"sidebarForecastDot": "Ye_ubq_sidebarForecastDot",
			"sidebarForecastProjected": "Ye_ubq_sidebarForecastProjected",
			"sidebarForecastSpark": "Ye_ubq_sidebarForecastSpark",
			"sidebarForecastSparkLimited": "Ye_ubq_sidebarForecastSparkLimited",
			"sidebarForecastSparkPending": "Ye_ubq_sidebarForecastSparkPending",
			"sidebarForecastSparkRisk": "Ye_ubq_sidebarForecastSparkRisk",
			"sidebarForecastTitle": "Ye_ubq_sidebarForecastTitle",
			"sidebarForecastTop": "Ye_ubq_sidebarForecastTop",
			"sidebarGaugeArc": "Ye_ubq_sidebarGaugeArc",
			"sidebarGaugeArea": "Ye_ubq_sidebarGaugeArea",
			"sidebarGaugeCenter": "Ye_ubq_sidebarGaugeCenter",
			"sidebarGaugeRing": "Ye_ubq_sidebarGaugeRing",
			"sidebarGaugeRows": "Ye_ubq_sidebarGaugeRows",
			"sidebarGaugeSvg": "Ye_ubq_sidebarGaugeSvg",
			"sidebarGaugeTrack": "Ye_ubq_sidebarGaugeTrack",
			"sidebarHead": "Ye_ubq_sidebarHead",
			"sidebarHeadRight": "Ye_ubq_sidebarHeadRight",
			"sidebarHistory": "Ye_ubq_sidebarHistory",
			"sidebarIcon": "Ye_ubq_sidebarIcon",
			"sidebarIconIdle": "Ye_ubq_sidebarIconIdle",
			"sidebarLogo": "Ye_ubq_sidebarLogo",
			"sidebarNoAccounts": "Ye_ubq_sidebarNoAccounts",
			"sidebarPicker": "Ye_ubq_sidebarPicker",
			"sidebarPickerMain": "Ye_ubq_sidebarPickerMain",
			"sidebarPickerMenu": "Ye_ubq_sidebarPickerMenu",
			"sidebarPickerOptions": "Ye_ubq_sidebarPickerOptions",
			"sidebarPickerRank": "Ye_ubq_sidebarPickerRank",
			"sidebarQuickTabs": "Ye_ubq_sidebarQuickTabs",
			"sidebarQuotaLine": "Ye_ubq_sidebarQuotaLine",
			"sidebarQuotaLineHead": "Ye_ubq_sidebarQuotaLineHead",
			"sidebarQuotaLines": "Ye_ubq_sidebarQuotaLines",
			"sidebarQuotaPage": "Ye_ubq_sidebarQuotaPage",
			"sidebarQuotaPercent": "Ye_ubq_sidebarQuotaPercent",
			"sidebarRefresh": "Ye_ubq_sidebarRefresh",
			"sidebarResetText": "Ye_ubq_sidebarResetText",
			"sidebarResizeHandle": "Ye_ubq_sidebarResizeHandle",
			"sidebarReturn": "Ye_ubq_sidebarReturn",
			"sidebarRoot": "Ye_ubq_sidebarRoot",
			"sidebarSetupAction": "Ye_ubq_sidebarSetupAction",
			"sidebarSetupStatus": "Ye_ubq_sidebarSetupStatus",
			"sidebarSetupText": "Ye_ubq_sidebarSetupText",
			"sidebarStage": "Ye_ubq_sidebarStage",
			"sidebarStatus": "Ye_ubq_sidebarStatus",
			"sidebarTabs": "Ye_ubq_sidebarTabs",
			"sidebarTitle": "Ye_ubq_sidebarTitle",
			"sidebarTrend": "Ye_ubq_sidebarTrend",
			"sidebarTrendArea": "Ye_ubq_sidebarTrendArea",
			"sidebarTrendAxis": "Ye_ubq_sidebarTrendAxis",
			"sidebarTrendBar": "Ye_ubq_sidebarTrendBar",
			"sidebarTrendBars": "Ye_ubq_sidebarTrendBars",
			"sidebarTrendDot": "Ye_ubq_sidebarTrendDot",
			"sidebarTrendFoot": "Ye_ubq_sidebarTrendFoot",
			"sidebarTrendHead": "Ye_ubq_sidebarTrendHead",
			"sidebarTrendHits": "Ye_ubq_sidebarTrendHits",
			"sidebarTrendLine": "Ye_ubq_sidebarTrendLine",
			"sidebarTrendMetrics": "Ye_ubq_sidebarTrendMetrics",
			"sidebarTrendPage": "Ye_ubq_sidebarTrendPage",
			"sidebarTrendPlot": "Ye_ubq_sidebarTrendPlot",
			"sidebarTrendRanges": "Ye_ubq_sidebarTrendRanges",
			"sidebarTrendState": "Ye_ubq_sidebarTrendState",
			"sidebarTrendZero": "Ye_ubq_sidebarTrendZero",
			"sidebarWindowLabel": "Ye_ubq_sidebarWindowLabel",
			"srOnly": "Ye_ubq_srOnly"
		};
		// src/client/usage/sidebar-quota-placement.ts
		const SIDEBAR_QUOTA_PLACEMENT_STORAGE_KEY = "dsh-opencode-go:sidebar-quota-placement:v1";
		const SIDEBAR_QUOTA_MAX_WIDTH = 480;
		const SIDEBAR_RESIZE_DIRECTIONS = ["w", "e"];
		function finiteCoordinate(value) {
			return typeof value === "number" && Number.isFinite(value);
		}
		function parseSidebarQuotaPlacement(value) {
			if (value === null || typeof value !== "object" || Array.isArray(value)) return { mode: "docked" };
			const row = value;
			const placement = { mode: row.mode === "floating" ? "floating" : "docked" };
			if (finiteCoordinate(row.x) && finiteCoordinate(row.y)) {
				placement.x = Math.round(row.x);
				placement.y = Math.round(row.y);
			}
			if (finiteCoordinate(row.width) && row.width > 0) placement.width = Math.round(row.width);
			if (row.collapsed === true) placement.collapsed = true;
			return placement;
		}
		function readSidebarQuotaPlacement(storage) {
			const target = storage ?? (typeof localStorage === "undefined" ? void 0 : localStorage);
			if (target === void 0) return { mode: "docked" };
			try {
				const raw = target.getItem(SIDEBAR_QUOTA_PLACEMENT_STORAGE_KEY);
				return raw === null ? { mode: "docked" } : parseSidebarQuotaPlacement(JSON.parse(raw));
			} catch {
				return { mode: "docked" };
			}
		}
		function writeSidebarQuotaPlacement(value, storage) {
			const target = storage ?? (typeof localStorage === "undefined" ? void 0 : localStorage);
			if (target === void 0) return;
			const next = {
				mode: value.mode,
				...finiteCoordinate(value.x) && finiteCoordinate(value.y) ? {
					x: Math.round(value.x),
					y: Math.round(value.y)
				} : {},
				...finiteCoordinate(value.width) && value.width > 0 ? { width: Math.round(value.width) } : {},
				...value.collapsed === true ? { collapsed: true } : {}
			};
			try {
				target.setItem(SIDEBAR_QUOTA_PLACEMENT_STORAGE_KEY, JSON.stringify(next));
			} catch {}
		}
		function sidebarQuotaTopMargin(margin = 12, doc) {
			const root = doc !== void 0 ? doc.documentElement : typeof document === "undefined" ? void 0 : document.documentElement;
			if (root === void 0 || root === null) return margin;
			const styles = typeof getComputedStyle === "function" ? getComputedStyle(root) : void 0;
			const clearance = Number.parseFloat(styles?.getPropertyValue("--dsh-frame-top-clearance") ?? "");
			if (!Number.isFinite(clearance)) return margin;
			return Math.ceil(Math.max(margin, (root.hasAttribute("data-fullscreen") ? 0 : clearance) + 20));
		}
		const MIN_FLOATING_CHROME = {
			width: 110,
			height: 78
		};
		function sidebarQuotaViewport() {
			return {
				width: typeof window === "undefined" ? 1024 : window.innerWidth || 1024,
				height: typeof window === "undefined" ? 768 : window.innerHeight || 768
			};
		}
		function fitsFloatingChrome(viewport, topMargin = 12, margin = 12) {
			return viewport.width - margin * 2 >= MIN_FLOATING_CHROME.width && viewport.height - topMargin - margin >= MIN_FLOATING_CHROME.height;
		}
		function clampSidebarQuotaPosition(point, card, viewport, topMargin = 12, margin = 12) {
			const width = Math.max(0, finiteCoordinate(card.width) ? card.width : 0);
			const height = Math.max(0, finiteCoordinate(card.height) ? card.height : 0);
			const minX = Math.ceil(margin);
			const minY = Math.ceil(topMargin);
			const maxX = Math.max(minX, Math.floor(viewport.width - width - margin));
			const maxY = Math.max(minY, Math.floor(viewport.height - height - margin));
			return {
				x: Math.min(maxX, Math.max(minX, Math.round(point.x))),
				y: Math.min(maxY, Math.max(minY, Math.round(point.y)))
			};
		}
		function clampSidebarQuotaWidth(width, viewport, margin = 12) {
			const availableWidth = Math.max(1, viewport.width - margin * 2);
			const minWidth = Math.min(260, availableWidth);
			const maxWidth = Math.min(SIDEBAR_QUOTA_MAX_WIDTH, availableWidth);
			const candidate = finiteCoordinate(width) && width > 0 ? width : 320;
			return Math.round(Math.min(maxWidth, Math.max(minWidth, candidate)));
		}
		function resizeSidebarQuotaWidth(start, deltaX, direction, viewport, margin = 12) {
			const availableWidth = Math.max(1, viewport.width - margin * 2);
			const minWidth = Math.min(260, availableWidth);
			const maxWidth = Math.min(SIDEBAR_QUOTA_MAX_WIDTH, availableWidth);
			let left = start.x;
			let right = start.x + start.width;
			if (direction === "w") {
				const minLeft = Math.max(margin, right - maxWidth);
				const maxLeft = Math.max(minLeft, right - minWidth);
				left = Math.min(maxLeft, Math.max(minLeft, start.x + deltaX));
			} else {
				const maxRight = Math.min(viewport.width - margin, left + maxWidth);
				const minRight = Math.min(maxRight, left + minWidth);
				right = Math.max(minRight, Math.min(maxRight, start.x + start.width + deltaX));
			}
			return {
				x: Math.round(left),
				width: Math.round(right - left)
			};
		}
		function createSidebarQuotaPlacement(storage, initial = readSidebarQuotaPlacement(storage)) {
			const store = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)({
				...initial,
				overlayReady: false,
				focusToken: 0
			});
			const save = (value) => {
				writeSidebarQuotaPlacement(value, storage);
			};
			return {
				getSnapshot: store.getSnapshot,
				subscribe: store.subscribe,
				setMode(mode, anchor) {
					const current = store.getSnapshot();
					if (current.mode === mode) return;
					store.set({
						...current,
						mode,
						focusToken: current.focusToken + 1,
						...mode === "floating" && anchor !== void 0 ? {
							anchor,
							...typeof current.x === "number" && typeof current.y === "number" ? {} : {
								x: Math.round(anchor.x),
								y: Math.round(anchor.y)
							}
						} : {}
					});
					save(store.getSnapshot());
				},
				setPosition(point) {
					if (!finiteCoordinate(point.x) || !finiteCoordinate(point.y)) return;
					const current = store.getSnapshot();
					const next = {
						...current,
						x: Math.round(point.x),
						y: Math.round(point.y)
					};
					if (next.x === current.x && next.y === current.y) return;
					store.set(next);
					save(next);
				},
				setGeometry(point, size) {
					if (!finiteCoordinate(point.x) || !finiteCoordinate(point.y)) return;
					if (size.width !== void 0 && (!finiteCoordinate(size.width) || size.width <= 0)) return;
					const current = store.getSnapshot();
					const next = {
						...current,
						x: Math.round(point.x),
						y: Math.round(point.y),
						...size.width !== void 0 ? { width: Math.round(size.width) } : {}
					};
					if (next.x === current.x && next.y === current.y && next.width === current.width) return;
					store.set(next);
					save(next);
				},
				setCollapsed(collapsed) {
					const current = store.getSnapshot();
					if (current.collapsed === true === collapsed) return;
					const next = { ...current };
					if (collapsed) next.collapsed = true;
					else delete next.collapsed;
					store.set(next);
					save(next);
				},
				setOverlayReady(ready) {
					if (store.getSnapshot().overlayReady === ready) return;
					store.set({
						...store.getSnapshot(),
						overlayReady: ready
					});
				}
			};
		}
		function isSidebarQuotaFloating(snapshot) {
			return snapshot.mode === "floating" && snapshot.overlayReady;
		}
		// src/client/usage/SidebarFloatingFrame.tsx
		const INTERACTIVE_CONTROL_SELECTOR = "button, input, select, textarea, a, [role=\"option\"], [data-no-drag]";
		function isInteractiveTarget(target) {
			return target instanceof Element && target.closest(INTERACTIVE_CONTROL_SELECTOR) !== null;
		}
		function SidebarPlacementTitle() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: SidebarQuota_module_css_default.sidebarBrand,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GoRowIcon, {
					size: 15,
					className: SidebarQuota_module_css_default.sidebarLogo
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
					className: SidebarQuota_module_css_default.sidebarTitle,
					children: "OpenCode Go"
				})]
			});
		}
		function SidebarCollapseToggle({ chrome, t }) {
			if (chrome === void 0 || !chrome.floating || chrome.toggleCollapsed === void 0) return null;
			const label = t(chrome.collapsed ? "sidebarQuotaExpand" : "sidebarQuotaCollapse");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				ref: chrome.collapseRef,
				type: "button",
				className: SidebarQuota_module_css_default.sidebarFloat,
				"aria-label": label,
				title: label,
				"aria-expanded": !chrome.collapsed,
				onClick: chrome.toggleCollapsed,
				children: chrome.collapsed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronDown$4, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CollapseIcon, {})
			});
		}
		function SidebarPlacementToggle({ chrome, t }) {
			if (chrome === void 0 || !chrome.canFloat) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				ref: chrome.toggleRef,
				type: "button",
				className: SidebarQuota_module_css_default.sidebarFloat,
				"aria-label": t(chrome.floating ? "sidebarQuotaDock" : "sidebarQuotaFloat"),
				title: t(chrome.floating ? "sidebarQuotaDock" : "sidebarQuotaFloat"),
				onClick: chrome.toggle,
				children: chrome.floating ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DockIcon, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FloatIcon, {})
			});
		}
		function SidebarWidthHandles({ t, handlers }) {
			const label = t("sidebarQuotaResizeHandle");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: SIDEBAR_RESIZE_DIRECTIONS.map((direction) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: SidebarQuota_module_css_default.sidebarResizeHandle,
				"data-resize": direction,
				role: "separator",
				"aria-orientation": "vertical",
				"aria-label": label,
				...handlers
			}, direction)) });
		}
		function SidebarFloatingFrame({ placement, placementSnapshot, appearanceTheme, contentRef, collapsed, onToggleCollapsed, t, children }) {
			const tokens = useGoThemeTokens(appearanceTheme);
			const layerRef = (0, react.useRef)(null);
			const cardRef = (0, react.useRef)(null);
			const [point, setPoint] = (0, react.useState)();
			const [width, setWidth] = (0, react.useState)(320);
			const [layerOrigin, setLayerOrigin] = (0, react.useState)({
				x: 0,
				y: 0
			});
			const [ready, setReady] = (0, react.useState)(false);
			const [dragging, setDragging] = (0, react.useState)(false);
			const [resizingDirection, setResizingDirection] = (0, react.useState)(null);
			const pointRef = (0, react.useRef)(void 0);
			const widthRef = (0, react.useRef)(320);
			const dragRef = (0, react.useRef)(null);
			const resizeRef = (0, react.useRef)(null);
			const pendingWidthCommit = (0, react.useRef)(void 0);
			const storedX = placementSnapshot?.x;
			const storedY = placementSnapshot?.y;
			const storedWidth = placementSnapshot?.width;
			const anchorX = placementSnapshot?.anchor?.x;
			const anchorY = placementSnapshot?.anchor?.y;
			const viewport = sidebarQuotaViewport();
			const frameTop = sidebarQuotaTopMargin();
			const commitPoint = (0, react.useCallback)((next) => {
				pointRef.current = next;
				setPoint((previous) => previous !== void 0 && previous.x === next.x && previous.y === next.y ? previous : next);
			}, []);
			const commitWidth = (0, react.useCallback)((next) => {
				widthRef.current = next;
				setWidth((previous) => previous === next ? previous : next);
			}, []);
			const syncLayerOrigin = (0, react.useCallback)(() => {
				const layer = layerRef.current?.getBoundingClientRect();
				if (layer === void 0) return;
				setLayerOrigin((previous) => previous.x === layer.left && previous.y === layer.top ? previous : {
					x: layer.left,
					y: layer.top
				});
			}, []);
			const dockForViewport = (0, react.useCallback)(() => {
				dragRef.current = null;
				resizeRef.current = null;
				pendingWidthCommit.current = void 0;
				pointRef.current = void 0;
				setDragging(false);
				setResizingDirection(null);
				placement?.setMode("docked");
			}, [placement]);
			const clampToViewport = (0, react.useCallback)((candidate, overrideWidth) => {
				syncLayerOrigin();
				const rect = (cardRef.current ?? contentRef.current)?.getBoundingClientRect();
				const clamped = clampSidebarQuotaPosition(candidate, {
					width: overrideWidth ?? (rect !== void 0 && rect.width > 0 ? rect.width : widthRef.current),
					height: rect !== void 0 && rect.height > 0 ? rect.height : collapsed ? 40 : 200
				}, sidebarQuotaViewport(), sidebarQuotaTopMargin());
				commitPoint(clamped);
				return clamped;
			}, [
				collapsed,
				commitPoint,
				contentRef,
				syncLayerOrigin
			]);
			const applyWidthResize = (0, react.useCallback)((session) => {
				const currentViewport = sidebarQuotaViewport();
				const startWidth = clampSidebarQuotaWidth(session.startWidth, currentViewport);
				const next = resizeSidebarQuotaWidth({
					x: session.startX,
					width: startWidth
				}, session.deltaX, session.direction, currentViewport);
				commitWidth(next.width);
				clampToViewport({
					x: next.x,
					y: pointRef.current?.y ?? sidebarQuotaTopMargin()
				}, next.width);
				return session.deltaX !== 0 && next.width !== startWidth ? next.width : void 0;
			}, [clampToViewport, commitWidth]);
			const syncGeometry = (0, react.useCallback)(() => {
				const currentViewport = sidebarQuotaViewport();
				if (!fitsFloatingChrome(currentViewport, sidebarQuotaTopMargin())) {
					dockForViewport();
					return;
				}
				syncLayerOrigin();
				if (resizeRef.current !== null) {
					applyWidthResize(resizeRef.current);
					return;
				}
				const nextWidth = pendingWidthCommit.current;
				if (nextWidth !== void 0) {
					pendingWidthCommit.current = void 0;
					if (pointRef.current !== void 0) {
						const clamped = clampToViewport(pointRef.current, nextWidth);
						placement?.setGeometry(clamped, { width: nextWidth });
					}
					return;
				}
				const clampedWidth = clampSidebarQuotaWidth(storedWidth ?? 320, currentViewport);
				commitWidth(clampedWidth);
				const seed = pointRef.current ?? (typeof storedX === "number" && typeof storedY === "number" ? {
					x: storedX,
					y: storedY
				} : void 0) ?? (typeof anchorX === "number" && typeof anchorY === "number" ? {
					x: anchorX,
					y: anchorY
				} : void 0) ?? {
					x: 12,
					y: currentViewport.height - 220
				};
				clampToViewport(seed, collapsed ? void 0 : clampedWidth);
				setReady(true);
			}, [
				anchorX,
				anchorY,
				applyWidthResize,
				clampToViewport,
				collapsed,
				commitWidth,
				dockForViewport,
				placement,
				storedWidth,
				storedX,
				storedY,
				syncLayerOrigin
			]);
			(0, react.useLayoutEffect)(() => {
				syncGeometry();
			}, [
				syncGeometry,
				viewport.width,
				viewport.height,
				frameTop,
				width,
				collapsed,
				resizingDirection
			]);
			(0, react.useLayoutEffect)(() => {
				window.addEventListener("resize", syncGeometry);
				window.visualViewport?.addEventListener("resize", syncGeometry);
				document.addEventListener("fullscreenchange", syncGeometry);
				const cardObserver = typeof ResizeObserver === "function" && cardRef.current !== null ? new ResizeObserver(syncGeometry) : void 0;
				if (cardRef.current !== null) cardObserver?.observe(cardRef.current);
				return () => {
					window.removeEventListener("resize", syncGeometry);
					window.visualViewport?.removeEventListener("resize", syncGeometry);
					document.removeEventListener("fullscreenchange", syncGeometry);
					cardObserver?.disconnect();
				};
			}, [syncGeometry]);
			(0, react.useEffect)(() => () => {
				dragRef.current = null;
				resizeRef.current = null;
			}, []);
			const dragHandlers = {
				onPointerDown: (event) => {
					if (event.button !== 0 || pointRef.current === void 0 || isInteractiveTarget(event.target)) return;
					event.preventDefault();
					event.currentTarget.setPointerCapture?.(event.pointerId);
					dragRef.current = {
						pointerId: event.pointerId,
						pointerX: event.clientX,
						pointerY: event.clientY,
						start: clampToViewport(pointRef.current),
						moved: false
					};
				},
				onPointerMove: (event) => {
					const session = dragRef.current;
					if (session === null || session.pointerId !== event.pointerId) return;
					const dx = event.clientX - session.pointerX;
					const dy = event.clientY - session.pointerY;
					if (!session.moved && dx === 0 && dy === 0) return;
					session.moved = true;
					setDragging(true);
					event.preventDefault();
					clampToViewport({
						x: session.start.x + dx,
						y: session.start.y + dy
					});
				},
				onPointerUp: (event) => {
					const session = dragRef.current;
					if (session === null || session.pointerId !== event.pointerId) return;
					const dx = event.clientX - session.pointerX;
					const dy = event.clientY - session.pointerY;
					const moved = session.moved || dx !== 0 || dy !== 0;
					dragRef.current = null;
					setDragging(false);
					event.currentTarget.releasePointerCapture?.(event.pointerId);
					if (!moved) return;
					const next = clampToViewport({
						x: session.start.x + dx,
						y: session.start.y + dy
					});
					placement?.setPosition(next);
				},
				onPointerCancel: (event) => {
					const session = dragRef.current;
					if (session === null || session.pointerId !== event.pointerId) return;
					dragRef.current = null;
					setDragging(false);
					clampToViewport(session.start);
				},
				onLostPointerCapture: (event) => {
					const session = dragRef.current;
					if (session === null || session.pointerId !== event.pointerId) return;
					dragRef.current = null;
					setDragging(false);
					clampToViewport(session.start);
				},
				onDoubleClick: (event) => {
					if (isInteractiveTarget(event.target)) return;
					onToggleCollapsed();
				},
				onKeyDown: (event) => {
					if (event.target !== event.currentTarget || pointRef.current === void 0) return;
					const step = event.shiftKey ? 48 : 16;
					let dx = 0;
					let dy = 0;
					if (event.key === "ArrowLeft") dx = -step;
					else if (event.key === "ArrowRight") dx = step;
					else if (event.key === "ArrowUp") dy = -step;
					else if (event.key === "ArrowDown") dy = step;
					else return;
					event.preventDefault();
					const next = clampToViewport({
						x: pointRef.current.x + dx,
						y: pointRef.current.y + dy
					});
					placement?.setPosition(next);
				}
			};
			const cancelResize = (session) => {
				resizeRef.current = null;
				setResizingDirection(null);
				session.deltaX = 0;
				applyWidthResize(session);
			};
			const resizeHandlers = {
				onPointerDown: (event) => {
					if (collapsed || event.button !== 0 || resizeRef.current !== null) return;
					const direction = event.currentTarget.dataset.resize;
					if (direction !== "w" && direction !== "e") return;
					const rect = cardRef.current?.getBoundingClientRect();
					if (rect === void 0 || rect.width <= 0) return;
					event.preventDefault();
					event.stopPropagation();
					event.currentTarget.setPointerCapture?.(event.pointerId);
					resizeRef.current = {
						pointerId: event.pointerId,
						pointerX: event.clientX,
						direction,
						startX: rect.left,
						startWidth: rect.width,
						deltaX: 0
					};
					setResizingDirection(direction);
				},
				onPointerMove: (event) => {
					const session = resizeRef.current;
					if (session === null || session.pointerId !== event.pointerId) return;
					event.preventDefault();
					session.deltaX = event.clientX - session.pointerX;
					applyWidthResize(session);
				},
				onPointerUp: (event) => {
					const session = resizeRef.current;
					if (session === null || session.pointerId !== event.pointerId) return;
					session.deltaX = event.clientX - session.pointerX;
					resizeRef.current = null;
					setResizingDirection(null);
					event.currentTarget.releasePointerCapture?.(event.pointerId);
					const adjustedWidth = applyWidthResize(session);
					if (adjustedWidth !== void 0) pendingWidthCommit.current = adjustedWidth;
				},
				onPointerCancel: (event) => {
					const session = resizeRef.current;
					if (session === null || session.pointerId !== event.pointerId) return;
					cancelResize(session);
				},
				onLostPointerCapture: (event) => {
					const session = resizeRef.current;
					if (session === null || session.pointerId !== event.pointerId) return;
					cancelResize(session);
				}
			};
			const verticalInsets = frameTop + 12;
			const top = Math.max(frameTop, point?.y ?? frameTop);
			const appliedMinWidth = Math.min(260, Math.max(1, viewport.width - 24));
			const cardStyle = {
				position: "absolute",
				left: (point?.x ?? 0) - layerOrigin.x,
				top: top - layerOrigin.y,
				width: collapsed ? "auto" : width,
				...collapsed ? {} : { minWidth: appliedMinWidth },
				"--sidebar-quota-max-height": `max(0px, calc(100vh - ${verticalInsets}px))`,
				"--sidebar-quota-bottom-room": `calc(100vh - ${top + 12}px)`,
				visibility: ready ? "visible" : "hidden",
				pointerEvents: "auto"
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: layerRef,
				className: SidebarQuota_module_css_default.sidebarFloatLayer,
				style: { pointerEvents: "none" },
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					ref: cardRef,
					className: SidebarQuota_module_css_default.sidebarFloatCard,
					"data-collapsed": collapsed ? "" : void 0,
					"data-dragging": dragging ? "" : void 0,
					"data-resizing": resizingDirection ?? void 0,
					style: {
						...themeStyle(tokens),
						...cardStyle
					},
					children: [!collapsed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarWidthHandles, {
						t,
						handlers: resizeHandlers
					}) : null, children({
						dragging,
						dragHandlers
					})]
				})
			});
		}
		// src/client/usage/SidebarAccountPicker.tsx
		function SidebarAccountPicker({ accounts, activeRef, callingRef, accountName, t, fixed, tokens, onSelect, onReturnToMain }) {
			const [open, setOpen] = (0, react.useState)(false);
			const [query, setQuery] = (0, react.useState)("");
			const trigger = (0, react.useRef)(null);
			const picker = (0, react.useRef)(null);
			const menu = (0, react.useRef)(null);
			const search = (0, react.useRef)(null);
			const id = (0, react.useId)();
			const close = (restore) => {
				setOpen(false);
				if (restore) trigger.current?.focus({ preventScroll: true });
			};
			const toggle = () => {
				setQuery("");
				setOpen(!open);
			};
			(0, react.useLayoutEffect)(() => {
				const anchor = picker.current;
				const popup = menu.current;
				if (!open || !anchor || !popup) return;
				const position = () => {
					const { width, height } = popup.getBoundingClientRect();
					const bounds = anchor.getBoundingClientRect();
					const viewport = sidebarQuotaViewport();
					const margin = 12;
					const gap = 5;
					const above = bounds.top - gap - margin;
					const below = viewport.height - margin - bounds.bottom - gap;
					const rightAligned = bounds.right - width;
					const left = Math.max(margin, Math.min(viewport.width - margin - width, rightAligned >= margin ? rightAligned : bounds.left));
					const preferredTop = height <= above || below < above ? bounds.top - gap - height : bounds.bottom + gap;
					const top = Math.max(margin, Math.min(viewport.height - margin - height, preferredTop));
					if (fixed) {
						popup.style.left = `${left}px`;
						popup.style.top = `${top}px`;
						popup.style.transform = "";
					} else {
						popup.style.left = "";
						popup.style.top = "";
						popup.style.transform = `translate(${left - bounds.left}px, ${top - bounds.top}px)`;
					}
				};
				position();
				const observer = typeof ResizeObserver === "function" ? new ResizeObserver(position) : void 0;
				observer?.observe(anchor);
				observer?.observe(popup);
				window.addEventListener("resize", position);
				const onScroll = (event) => {
					if (fixed || !(event.target instanceof Node && popup.contains(event.target))) position();
				};
				window.addEventListener("scroll", onScroll, true);
				return () => {
					observer?.disconnect();
					window.removeEventListener("resize", position);
					window.removeEventListener("scroll", onScroll, true);
				};
			}, [open, fixed]);
			(0, react.useEffect)(() => {
				if (!open) return;
				search.current?.focus({ preventScroll: fixed });
				const outside = (event) => {
					const target = event.target;
					if (!picker.current?.contains(target) && !menu.current?.contains(target)) setOpen(false);
				};
				document.addEventListener("pointerdown", outside);
				document.addEventListener("focusin", outside);
				return () => {
					document.removeEventListener("pointerdown", outside);
					document.removeEventListener("focusin", outside);
				};
			}, [open]);
			(0, react.useEffect)(() => {
				setOpen(false);
			}, [callingRef]);
			const options = accounts.map((account, index) => ({
				account,
				index,
				name: account.name || t("accountDefault")
			})).filter(({ name }) => name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
			const following = activeRef === callingRef;
			const menuContent = open ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				role: "group",
				className: SidebarQuota_module_css_default.sidebarPickerMenu,
				id,
				ref: menu,
				"data-fixed": fixed ? "" : void 0,
				"aria-label": t("sidebarChooseAccount"),
				style: themeStyle(tokens),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					ref: search,
					type: "search",
					"aria-label": t("sidebarSearchAccounts"),
					placeholder: t("sidebarSearchAccounts"),
					value: query,
					onChange: (event) => {
						setQuery(event.target.value);
					}
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: SidebarQuota_module_css_default.sidebarPickerOptions,
					children: [options.map(({ account, index, name }) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-pressed": account.apiKeyEnv === activeRef,
						onClick: () => {
							onSelect(account);
							close(true);
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: SidebarQuota_module_css_default.sidebarPickerRank,
								"aria-hidden": "true",
								children: ["#", index + 1]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: SidebarQuota_module_css_default.sidebarBadgeText,
								title: name,
								children: name
							}),
							account.apiKeyEnv === callingRef ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: SidebarQuota_module_css_default.sidebarPickerMain,
								children: t("accountSessionMain")
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}),
							account.apiKeyEnv === activeRef ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tick, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {})
						]
					}, account.id)), !options.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: SidebarQuota_module_css_default.sidebarNoAccounts,
						children: t("sidebarNoMatchingAccounts")
					}) : null]
				})]
			}) : null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: SidebarQuota_module_css_default.sidebarPicker,
				ref: picker,
				"data-no-drag": "",
				onKeyDown: (event) => {
					if (!open) return;
					if (event.key === "Escape") {
						event.preventDefault();
						event.stopPropagation();
						close(true);
						return;
					}
					const buttons = Array.from(menu.current?.querySelectorAll("[aria-pressed]") ?? []);
					if (event.key === "Enter" && event.target === search.current && buttons[0]) {
						event.preventDefault();
						buttons[0].click();
					}
					if (!buttons.length || event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
					event.preventDefault();
					const index = buttons.indexOf(document.activeElement);
					buttons[event.key === "ArrowDown" ? (index + 1) % buttons.length : index <= 0 ? buttons.length - 1 : index - 1]?.focus();
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: SidebarQuota_module_css_default.sidebarAccountGroup,
					"data-split": following ? void 0 : "",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: `${SidebarQuota_module_css_default.sidebarBadge} ${SidebarQuota_module_css_default.sidebarAccountButton}`,
						ref: trigger,
						"aria-label": `${t("sidebarChooseAccount")}: ${accountName}`,
						"aria-expanded": open,
						"aria-controls": open ? id : void 0,
						title: accountName,
						onClick: toggle,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: SidebarQuota_module_css_default.sidebarBadgeText,
								children: accountName
							}),
							following ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: SidebarQuota_module_css_default.sidebarBadgeTag,
								children: t("accountSessionMain")
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronDown$4, {})
						]
					}), !following && onReturnToMain ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: SidebarQuota_module_css_default.sidebarReturn,
						"aria-label": t("sidebarReturnToMain"),
						title: t("sidebarReturnToMain"),
						onClick: () => {
							setOpen(false);
							onReturnToMain();
							trigger.current?.focus({ preventScroll: true });
						},
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ReturnIcon, {})
					}) : null]
				}), fixed && menuContent !== null && typeof document !== "undefined" ? (0, react_dom.createPortal)(menuContent, document.body) : menuContent]
			});
		}
		// src/client/usage/SidebarQuotaCard.tsx
		function dragSurfaceProps(chrome, t) {
			if (chrome === void 0 || !chrome.floating) return {};
			return {
				...chrome.dragHandlers,
				"data-draggable": "",
				"data-dragging": chrome.dragging ? "" : void 0,
				tabIndex: 0,
				title: t("sidebarQuotaDragHandle")
			};
		}
		function SidebarSetup({ state, variant, t, appearanceTheme, openSettings, retry, navigationFailed, openPending, chrome, iconRef, rootRef }) {
			const tokens = useGoThemeTokens(appearanceTheme);
			if (variant === "sidebar-icon") {
				if (state === "loading") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					ref: rootRef,
					className: UsagePill_module_css_default.root,
					style: themeStyle(tokens),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: [SidebarQuota_module_css_default.sidebarIcon, SidebarQuota_module_css_default.sidebarIconIdle].join(" "),
						role: "img",
						"aria-label": t("sidebarCredentialChecking"),
						"aria-busy": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChartIcon, {})
					})
				});
				const label = state === "failed" ? t("sidebarCredentialRetry") : navigationFailed ? t("settingsNavigationUnavailable") : t("sidebarQuotaConfigure");
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					ref: rootRef,
					className: UsagePill_module_css_default.root,
					style: themeStyle(tokens),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						ref: iconRef,
						type: "button",
						className: SidebarQuota_module_css_default.sidebarIcon,
						"aria-label": label,
						title: label,
						disabled: openPending,
						onClick: state === "failed" ? retry : openSettings,
						children: state === "failed" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RefreshIcon$1, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChartIcon, {})
					})
				});
			}
			if (chrome?.floating && chrome.collapsed) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				ref: rootRef,
				className: [UsagePill_module_css_default.root, SidebarQuota_module_css_default.sidebarRoot].join(" "),
				"data-wide": "true",
				style: themeStyle(tokens),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: SidebarQuota_module_css_default.sidebarCompactPill,
					role: "group",
					"aria-label": t("usageTitle"),
					"aria-busy": state === "loading",
					...dragSurfaceProps(chrome, t),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: UsagePill_module_css_default.pillStatus,
							"data-warning": "",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
							className: SidebarQuota_module_css_default.sidebarCompactTitle,
							children: "OpenCode Go"
						}),
						state === "loading" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: SidebarQuota_module_css_default.sidebarCompactMuted,
							role: "status",
							children: t("sidebarCredentialChecking")
						}) : null,
						state === "unconfigured" || state === "paused" || state === "unselected" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: SidebarQuota_module_css_default.sidebarCompactAction,
							disabled: openPending,
							onClick: openSettings,
							children: t(openPending ? "sidebarQuotaOpeningSettings" : "sidebarQuotaConfigure")
						}) : null,
						state === "failed" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: SidebarQuota_module_css_default.sidebarCompactAction,
							onClick: retry,
							children: t("sidebarCredentialRetry")
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: SidebarQuota_module_css_default.sidebarCompactActions,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarCollapseToggle, {
								chrome,
								t
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarPlacementToggle, {
								chrome,
								t
							})]
						})
					]
				})
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				ref: rootRef,
				className: [UsagePill_module_css_default.root, SidebarQuota_module_css_default.sidebarRoot].filter(Boolean).join(" "),
				"data-wide": "true",
				style: themeStyle(tokens),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: SidebarQuota_module_css_default.sidebarCard,
					"data-floating": chrome?.floating ? "" : void 0,
					role: "group",
					"aria-label": t("usageTitle"),
					"aria-busy": state === "loading",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: SidebarQuota_module_css_default.sidebarHead,
						...dragSurfaceProps(chrome, t),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarPlacementTitle, {}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: SidebarQuota_module_css_default.sidebarHeadRight,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarCollapseToggle, {
								chrome,
								t
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarPlacementToggle, {
								chrome,
								t
							})]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: SidebarQuota_module_css_default.sidebarCardBody,
						children: [
							state === "loading" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: SidebarQuota_module_css_default.sidebarSetupText,
								role: "status",
								children: t("sidebarCredentialChecking")
							}) : null,
							state === "unconfigured" || state === "paused" || state === "unselected" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: SidebarQuota_module_css_default.sidebarSetupText,
								children: t(state === "unselected" ? "singleMissing" : state === "paused" ? "poolPaused" : "sidebarQuotaSetupHint")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: SidebarQuota_module_css_default.sidebarSetupAction,
								disabled: openPending,
								onClick: openSettings,
								children: t(openPending ? "sidebarQuotaOpeningSettings" : "sidebarQuotaConfigure")
							})] }) : null,
							state === "failed" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: SidebarQuota_module_css_default.sidebarSetupText,
								role: "alert",
								children: t("sidebarCredentialFailed")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: SidebarQuota_module_css_default.sidebarSetupAction,
								onClick: retry,
								children: t("sidebarCredentialRetry")
							})] }) : null,
							navigationFailed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: SidebarQuota_module_css_default.sidebarSetupStatus,
								role: "status",
								children: t("settingsNavigationUnavailable")
							}) : null
						]
					})]
				})
			});
		}
		function percentTone(percent) {
			if (percent >= 100) return "limited";
			return percent >= 80 ? "high" : "normal";
		}
		function PoolSummary({ store, read, accounts, activeRef, refreshToken, t, compact = false }) {
			const refs = accounts.map((row) => row.apiKeyEnv).join(",");
			const revision = useUsageRevision(store);
			const [poolState, setPoolState] = (0, react.useState)({
				eligible: [],
				ready: 0
			});
			const lastRefresh = (0, react.useRef)(refreshToken);
			const active = (0, react.useRef)(activeRef);
			active.current = activeRef;
			(0, react.useEffect)(() => {
				const forced = refreshToken !== lastRefresh.current;
				lastRefresh.current = refreshToken;
				let stopped = false;
				let run = 0;
				let retryTimer;
				const refList = refs ? refs.split(",") : [];
				const update = async (force = false) => {
					if (!force && document.visibilityState === "hidden") return;
					const currentRun = ++run;
					if (retryTimer !== void 0) {
						clearTimeout(retryTimer);
						retryTimer = void 0;
					}
					try {
						const pool = await read();
						if (stopped || currentRun !== run) return;
						const nextEligible = pool.eligibleRefs.filter((ref) => refList.includes(ref));
						const cooling = (pool.coolingRefs ?? []).filter((ref) => nextEligible.includes(ref));
						const nextReady = Math.max(0, nextEligible.length - cooling.length);
						setPoolState((previous) => previous.ready === nextReady && previous.eligible.length === nextEligible.length && previous.eligible.every((ref, i) => ref === nextEligible[i]) ? previous : {
							eligible: nextEligible,
							ready: nextReady
						});
						if (nextEligible.length < 2) {
							if (refList.length >= 2 && (!pool.ready || pool.accounts.some((row) => refList.includes(row.ref) && row.state === "unknown"))) retryTimer = setTimeout(() => {
								update(false);
							}, 1e3);
							return;
						}
						await Promise.allSettled(nextEligible.map((ref) => store.readAccount(ref, force && ref !== active.current)));
					} catch {
						if (!stopped && currentRun === run) setPoolState({
							eligible: [],
							ready: 0
						});
					}
				};
				update(forced);
				const timer = setInterval(() => {
					update(false);
				}, 6e4);
				const onVisible = () => {
					update(false);
				};
				document.addEventListener("visibilitychange", onVisible);
				return () => {
					stopped = true;
					run++;
					clearInterval(timer);
					if (retryTimer !== void 0) clearTimeout(retryTimer);
					document.removeEventListener("visibilitychange", onVisible);
				};
			}, [
				store,
				read,
				refs,
				revision,
				refreshToken
			]);
			const summary = (0, react.useSyncExternalStore)(store.subscribe, () => {
				const averages = poolAveragePercents(poolState.eligible, (ref) => {
					const snapshot = store.getSnapshot(ref);
					return snapshot.reading && !snapshot.failure ? snapshot.reading.usage : void 0;
				});
				return averages ? averages.join(",") : "";
			}, () => "");
			if (!summary) return null;
			const values = summary.split(",").map(Number);
			const total = poolState.eligible.length;
			const dotTone = poolState.ready === 0 ? "limited" : poolState.ready < total ? "warn" : "ok";
			const availability = formatTranslated(t, "poolAvailability", {
				ready: poolState.ready,
				total
			});
			const summaryLabel = `${t("poolUsed")}: ${USAGE_WINDOWS.map((key, index) => `${t(`usage_${key}`)} ${values[index]}%`).join(" · ")} (${availability})`;
			if (compact) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: SidebarQuota_module_css_default.poolCompact,
				title: `${t("poolAverageHint")} · ${availability}`,
				"aria-label": summaryLabel,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: SidebarQuota_module_css_default.poolCompactHead,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: SidebarQuota_module_css_default.poolDot,
							"data-tone": dotTone,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
							className: SidebarQuota_module_css_default.poolCompactLabel,
							children: t("poolUsedShort")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: SidebarQuota_module_css_default.poolCount,
							"data-tone": dotTone,
							children: [
								poolState.ready,
								"/",
								total
							]
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: SidebarQuota_module_css_default.poolCompactValues,
					children: USAGE_WINDOWS.map((key, index) => {
						const percent = values[index];
						const tone = percentTone(percent);
						return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: SidebarQuota_module_css_default.poolCompactItem,
							"data-level": tone,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
								className: SidebarQuota_module_css_default.poolCompactDot,
								"data-tier": key,
								"data-level": tone,
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: [percent, "%"] })]
						}, key);
					})
				})]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: SidebarQuota_module_css_default.poolCard,
				title: t("poolAverageHint"),
				"aria-label": summaryLabel,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: SidebarQuota_module_css_default.poolHead,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: SidebarQuota_module_css_default.poolLabel,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: SidebarQuota_module_css_default.poolDot,
							"data-tone": dotTone,
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("poolUsed") })]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: SidebarQuota_module_css_default.poolCount,
						"data-tone": dotTone,
						children: availability
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: SidebarQuota_module_css_default.poolMetrics,
					children: USAGE_WINDOWS.map((key, index) => {
						const percent = values[index];
						const tone = percentTone(percent);
						const shortKey = key === "rolling" ? "usageRollingShort" : key === "weekly" ? "usageWeekShort" : "usageMonthShort";
						return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: SidebarQuota_module_css_default.poolMetric,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: SidebarQuota_module_css_default.poolMetricTop,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: SidebarQuota_module_css_default.poolMetricName,
										children: t(`usage_${key}`)
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: SidebarQuota_module_css_default.poolMetricShort,
										"aria-hidden": "true",
										children: t(shortKey)
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", {
										"data-level": tone,
										children: [percent, "%"]
									})
								]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: SidebarQuota_module_css_default.poolBar,
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
									className: SidebarQuota_module_css_default.poolBarFill,
									"data-tier": key,
									"data-level": tone,
									style: { width: `${clampPercent(percent)}%` }
								})
							})]
						}, key);
					})
				})]
			});
		}
		const QUOTA_FORECAST_STORAGE_KEY = "dsh-opencode-go:quota-period:v2";
		function readForecastBaselines() {
			try {
				if (typeof localStorage === "undefined") return {};
				const parsed = JSON.parse(localStorage.getItem(QUOTA_FORECAST_STORAGE_KEY) ?? "{}");
				if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
				const result = Object.create(null);
				for (const [key, value] of Object.entries(parsed)) {
					if (!value || typeof value !== "object" || Array.isArray(value)) continue;
					const row = value;
					if (typeof row.reset !== "string" || !Number.isFinite(Date.parse(row.reset))) continue;
					if (row.start !== void 0 && (typeof row.start !== "string" || !Number.isFinite(Date.parse(row.start)))) continue;
					if (typeof row.account !== "string") continue;
					result[key] = {
						account: row.account,
						reset: row.reset,
						...row.start === void 0 ? {} : { start: row.start }
					};
				}
				return result;
			} catch {
				return {};
			}
		}
		const forecastSources = /* @__PURE__ */ new Map();
		function forgetQuotaPeriod(ref) {
			const saved = readForecastBaselines();
			forecastSources.delete(ref);
			if (!Object.hasOwn(saved, ref)) return;
			delete saved[ref];
			try {
				localStorage.setItem(QUOTA_FORECAST_STORAGE_KEY, JSON.stringify(saved));
			} catch {}
		}
		const dayMs = 864e5;
		function nextPeriod(previous, account, reset, now) {
			const end = Date.parse(reset);
			if (!previous || previous.account !== account) return {
				account,
				reset
			};
			const start = Date.parse(previous.reset);
			if (end === start) return previous;
			const days = (end - start) / dayMs;
			return start <= now && now < end && days >= 27 && days <= 32 ? {
				account,
				reset,
				start: previous.reset
			} : {
				account,
				reset
			};
		}
		function useMonthlyForecast(usage, ref, account) {
			const [baseline, setBaseline] = (0, react.useState)();
			const reset = usage?.monthly.resetsAt;
			const source = usage?.source;
			(0, react.useEffect)(() => {
				if (!reset || !Number.isFinite(Date.parse(reset))) return;
				const saved = readForecastBaselines();
				const known = forecastSources.get(ref);
				const previous = known && known !== source ? void 0 : saved[ref];
				if (source) forecastSources.set(ref, source);
				const next = nextPeriod(previous, account, reset, Date.now());
				setBaseline(next);
				if (saved[ref] !== next) {
					saved[ref] = next;
					try {
						localStorage.setItem(QUOTA_FORECAST_STORAGE_KEY, JSON.stringify(saved));
					} catch {}
				}
			}, [
				account,
				ref,
				reset,
				source
			]);
			if (usage === void 0) return void 0;
			const monthly = usage.monthly;
			const end = Date.parse(monthly.resetsAt);
			const start = baseline?.account === account && Date.parse(baseline.reset) === end && baseline.start ? Date.parse(baseline.start) : NaN;
			const now = Date.now();
			const elapsed = now - start;
			const total = end - start;
			if (!Number.isFinite(elapsed) || !Number.isFinite(total) || total < 27 * dayMs || total > 32 * dayMs || elapsed < dayMs || now >= end || monthly.percent <= 0) return {
				percent: monthly.percent,
				resetsAt: monthly.resetsAt
			};
			const elapsedDays = elapsed / dayMs;
			const totalDays = total / dayMs;
			const pace = monthly.percent / elapsedDays;
			const projected = pace * totalDays;
			const daysToLimit = projected > 100 ? Math.max(0, (100 - monthly.percent) / pace) : void 0;
			return {
				percent: monthly.percent,
				resetsAt: monthly.resetsAt,
				projected,
				pace,
				...daysToLimit === void 0 ? {} : { daysToLimit }
			};
		}
		function QuotaIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: SidebarQuota_module_css_default.icon,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3 13V8m5 5V3m5 10V6" })
			});
		}
		function TrendIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				className: SidebarQuota_module_css_default.icon,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.5 12.5 6 8l3 2.5L13.5 4" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M10.5 4h3v3" })]
			});
		}
		function ForecastSpark({ state, percent, projected }) {
			const clampedNow = clampPercent(percent);
			const capY = state === "risk" || state === "limited" ? 9 : 6;
			const baseY = 25;
			const spanY = baseY - capY;
			const midX = 32;
			const currentY = Math.max(3, baseY - clampedNow / 100 * spanY);
			const midY = (baseY + currentY) / 2;
			const endY = projected === void 0 ? Math.max(capY + 4, currentY - 3) : Math.max(2, Math.min(24, baseY - Math.min(135, Math.max(0, projected)) / 100 * spanY));
			const toneClass = state === "limited" ? SidebarQuota_module_css_default.sidebarForecastSparkLimited : state === "risk" ? SidebarQuota_module_css_default.sidebarForecastSparkRisk : state === "pending" ? SidebarQuota_module_css_default.sidebarForecastSparkPending : "";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				className: `${SidebarQuota_module_css_default.sidebarForecastSpark} ${toneClass}`,
				viewBox: "0 0 64 28",
				fill: "none",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("line", {
						className: SidebarQuota_module_css_default.sidebarForecastCap,
						x1: "0",
						y1: capY,
						x2: "64",
						y2: capY,
						strokeDasharray: "2 2",
						strokeWidth: "1"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						className: SidebarQuota_module_css_default.sidebarForecastActual,
						d: `M2 ${baseY} L17 ${midY.toFixed(1)} L${midX} ${currentY.toFixed(1)}`,
						strokeWidth: "1.7",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						className: SidebarQuota_module_css_default.sidebarForecastProjected,
						d: `M${midX} ${currentY.toFixed(1)} L61 ${endY.toFixed(1)}`,
						strokeWidth: "1.4",
						strokeDasharray: "2.5 2.5",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						className: SidebarQuota_module_css_default.sidebarForecastDot,
						cx: midX,
						cy: currentY.toFixed(1),
						r: "2.3"
					})
				]
			});
		}
		function moveSidebarTab(event) {
			if (![
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End"
			].includes(event.key)) return;
			const tabs = event.currentTarget.querySelectorAll("[role=\"tab\"]");
			const index = event.key === "Home" ? 0 : event.key === "End" ? 1 : tabs[0]?.getAttribute("aria-selected") === "true" ? 1 : 0;
			event.preventDefault();
			event.stopPropagation();
			tabs[index]?.focus();
			tabs[index]?.click();
		}
		function SidebarPageTabs({ page, onChange, t, idPrefix, bottom = false }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: bottom ? SidebarQuota_module_css_default.sidebarBottomNav : SidebarQuota_module_css_default.sidebarTabs,
				role: "tablist",
				onKeyDown: moveSidebarTab,
				"aria-label": t("sidebarQuotaQuickNav"),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					id: `${idPrefix}-tab-quota`,
					type: "button",
					role: "tab",
					"aria-selected": page === "quota",
					tabIndex: page === "quota" ? 0 : -1,
					onClick: () => {
						onChange("quota");
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuotaIcon, {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("sidebarQuotaTabQuota") })]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					id: `${idPrefix}-tab-trend`,
					type: "button",
					role: "tab",
					"aria-selected": page === "trend",
					tabIndex: page === "trend" ? 0 : -1,
					onClick: () => {
						onChange("trend");
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TrendIcon, {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("sidebarQuotaTabTrend") })]
				})]
			});
		}
		function SidebarQuickTabs({ page, onChange, t, idPrefix }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: SidebarQuota_module_css_default.sidebarQuickTabs,
				role: "tablist",
				onKeyDown: moveSidebarTab,
				"aria-label": t("sidebarQuotaQuickNav"),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					id: `${idPrefix}-tab-quota`,
					type: "button",
					role: "tab",
					"aria-selected": page === "quota",
					tabIndex: page === "quota" ? 0 : -1,
					"aria-label": t("sidebarQuotaTabQuota"),
					title: t("sidebarQuotaTabQuota"),
					onClick: () => {
						onChange("quota");
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QuotaIcon, {})
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					id: `${idPrefix}-tab-trend`,
					type: "button",
					role: "tab",
					"aria-selected": page === "trend",
					tabIndex: page === "trend" ? 0 : -1,
					"aria-label": t("sidebarQuotaTabTrend"),
					title: t("sidebarQuotaTabTrend"),
					onClick: () => {
						onChange("trend");
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TrendIcon, {})
				})]
			});
		}
		function compactResetPhrase(resetsAt, t) {
			const { unit } = resetInterval(resetsAt, Date.now());
			if (unit === "due") return t("usageResetDue");
			if (unit === "unknown") return t("usageResetUnknown");
			return formatTranslated(t, "usageResetCompactPhrase", { time: resetCountdown(resetsAt, t, true) });
		}
		function ForecastPanel({ forecast, t, compact = false }) {
			if (forecast === void 0) return null;
			const reset = compactResetPhrase(forecast.resetsAt, t);
			const reached = forecast.percent >= 100;
			const risk = reached || forecast.daysToLimit !== void 0;
			const state = reached ? "limited" : risk ? "risk" : forecast.projected === void 0 ? "pending" : "ok";
			const daysToLimit = risk && !reached ? Math.max(1, Math.ceil(forecast.daysToLimit)) : 0;
			const detail = reached ? reset : forecast.projected === void 0 ? formatTranslated(t, "sidebarQuotaForecastPendingHint", {
				percent: forecast.percent,
				reset
			}) : risk ? daysToLimit === 1 ? t("sidebarQuotaForecastHitOne") : formatTranslated(t, "sidebarQuotaForecastHit", { days: daysToLimit }) : formatTranslated(t, "sidebarQuotaForecastWithin", {
				pace: (forecast.pace ?? 0).toFixed(1),
				total: Math.round(forecast.projected)
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: [SidebarQuota_module_css_default.sidebarForecast, compact ? SidebarQuota_module_css_default.sidebarForecastCompact : void 0].filter(Boolean).join(" "),
				"data-state": state,
				"data-risk": risk ? "" : void 0,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: SidebarQuota_module_css_default.sidebarForecastCopy,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: SidebarQuota_module_css_default.sidebarForecastTop,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: SidebarQuota_module_css_default.sidebarForecastTitle,
							children: t("sidebarQuotaForecastTitle")
						}), reached ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("usageLimited") }) : forecast.projected === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("sidebarQuotaForecastPending") }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", { children: [Math.round(forecast.projected), "%"] })]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", {
						title: detail,
						children: detail
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ForecastSpark, {
					state,
					percent: forecast.percent,
					projected: forecast.projected
				})]
			});
		}
		function sidebarTrendValues(report, metric) {
			return report.byDay.map((day) => metric === "costMicroCents" ? BigInt(day.costMicroCents) : metric === "tokens" ? BigInt(day.tokens) : BigInt(day.requests));
		}
		function trendRatio(value, maximum) {
			if (maximum <= 0n) return 0;
			return Number(value * 10000n / maximum) / 100;
		}
		function trendText(value, metric, locale) {
			return metric === "costMicroCents" ? historyMoney(String(value), locale) : historyNumber(String(value), locale, true);
		}
		function SidebarTrendChart({ report, metric, style, locale, activeIndex, onActiveIndex }) {
			const gradId = (0, react.useId)();
			const values = sidebarTrendValues(report, metric);
			const maximum = values.reduce((max, value) => value > max ? value : max, 0n);
			if (style === "segmented") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: SidebarQuota_module_css_default.sidebarTrendBars,
				role: "img",
				"aria-label": trendText(values.at(-1) ?? 0n, metric, locale),
				onPointerLeave: () => {
					onActiveIndex(null);
				},
				children: values.map((value, index) => {
					const label = `${dayText(report.byDay[index].day, locale)} · ${trendText(value, metric, locale)}`;
					return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: SidebarQuota_module_css_default.sidebarTrendBar,
						title: label,
						"aria-label": label,
						"data-latest": index === values.length - 1 ? "" : void 0,
						"data-active": activeIndex === index ? "" : void 0,
						onPointerEnter: () => {
							onActiveIndex(index);
						},
						onFocus: () => {
							onActiveIndex(index);
						},
						onBlur: () => {
							onActiveIndex(null);
						},
						children: value === 0n ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("em", {
							className: SidebarQuota_module_css_default.sidebarTrendZero,
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { style: { height: `${Math.max(4, trendRatio(value, maximum))}%` } })
					}, report.byDay[index].day);
				})
			});
			const points = values.map((value, index) => {
				return [values.length <= 1 ? 50 : 3 + index * 94 / (values.length - 1), 36 - trendRatio(value, maximum) * 30 / 100];
			});
			const line = points.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");
			const focusedPoint = points.length > 0 ? points[activeIndex !== null && activeIndex < points.length ? activeIndex : points.length - 1] : void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: SidebarQuota_module_css_default.sidebarTrendPlot,
				role: "img",
				"aria-label": trendText(values.at(-1) ?? 0n, metric, locale),
				onPointerLeave: () => {
					onActiveIndex(null);
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 100 40",
						preserveAspectRatio: "none",
						"aria-hidden": "true",
						children: [style === "gauge" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("linearGradient", {
							id: gradId,
							x1: "0",
							y1: "0",
							x2: "0",
							y2: "1",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "var(--go-accent)",
								stopOpacity: "0.24"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "var(--go-accent)",
								stopOpacity: "0.01"
							})]
						}) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
							className: SidebarQuota_module_css_default.sidebarTrendArea,
							d: `${line} L97 38 L3 38 Z`,
							fill: `url(#${gradId})`
						})] }) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
							className: SidebarQuota_module_css_default.sidebarTrendLine,
							d: line
						})]
					}),
					focusedPoint !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: SidebarQuota_module_css_default.sidebarTrendDot,
						style: {
							left: `${focusedPoint[0].toFixed(2)}%`,
							top: `${(focusedPoint[1] / 40 * 100).toFixed(2)}%`
						},
						"aria-hidden": "true"
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: SidebarQuota_module_css_default.sidebarTrendHits,
						children: values.map((value, index) => {
							const label = `${dayText(report.byDay[index].day, locale)} · ${trendText(value, metric, locale)}`;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								title: label,
								"aria-label": label,
								onPointerEnter: () => {
									onActiveIndex(index);
								},
								onFocus: () => {
									onActiveIndex(index);
								},
								onBlur: () => {
									onActiveIndex(null);
								}
							}, report.byDay[index].day);
						})
					})
				]
			});
		}
		function SidebarTrend({ report, failure, loading, range, metric, onRange, onMetric, onRetry, style, t, locale }) {
			const [activeIndex, setActiveIndex] = (0, react.useState)(null);
			(0, react.useEffect)(() => {
				setActiveIndex(null);
			}, [
				report,
				range,
				metric
			]);
			const values = report ? sidebarTrendValues(report, metric) : [];
			const today = report?.byDay.find((row) => row.day === utcToday());
			const last = today ? BigInt(today[metric]) : void 0;
			const average = values.length === 0 ? 0n : values.reduce((sum, value) => sum + value, 0n) / BigInt(values.length);
			const inspected = activeIndex !== null && report && report.byDay[activeIndex] !== void 0 ? {
				day: dayText(report.byDay[activeIndex].day, locale),
				value: trendText(values[activeIndex], metric, locale)
			} : void 0;
			const compactTrend = style === "compact";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: SidebarQuota_module_css_default.sidebarTrend,
				"data-compact": compactTrend ? "" : void 0,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: SidebarQuota_module_css_default.sidebarTrendHead,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", { children: [
							t("sidebarQuotaTabTrend"),
							" ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("sidebarQuotaTrendUtc") })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: SidebarQuota_module_css_default.sidebarTrendRanges,
							role: "group",
							"aria-label": t("sidebarQuotaTabTrend"),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": range === "7d",
								onClick: () => {
									onRange("7d");
								},
								children: t("sidebarQuotaTrendRange7d")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": range === "30d",
								onClick: () => {
									onRange("30d");
								},
								children: t("sidebarQuotaTrendRange30d")
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: SidebarQuota_module_css_default.sidebarTrendMetrics,
						"data-compact": compactTrend ? "" : void 0,
						role: "group",
						"aria-label": t("sidebarQuotaTabTrend"),
						children: [
							"tokens",
							"requests",
							"costMicroCents"
						].map((value) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": metric === value,
							onClick: () => {
								onMetric(value);
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(value === "tokens" ? "sidebarQuotaTrendMetricTokens" : value === "requests" ? "sidebarQuotaTrendMetricRequests" : "sidebarQuotaTrendMetricSpend") }), compactTrend ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: today ? trendText(BigInt(today[value]), value, locale) : "—" })]
						}, value))
					}),
					failure ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: SidebarQuota_module_css_default.sidebarTrendState,
						role: "alert",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("sidebarQuotaTrendUnavailable") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onRetry,
							children: t("sidebarQuotaTrendRetry")
						})]
					}) : loading && !report ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: SidebarQuota_module_css_default.sidebarTrendState,
						role: "status",
						children: t("sidebarQuotaTrendLoading")
					}) : report && values.every((value) => value === 0n) ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: SidebarQuota_module_css_default.sidebarTrendState,
						children: t("sidebarQuotaTrendEmpty")
					}) : report ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: SidebarQuota_module_css_default.sidebarTrendFoot,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: inspected ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								inspected.day,
								" · ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: inspected.value })
							] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								t("sidebarQuotaTrendToday"),
								" ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: last === void 0 ? "—" : trendText(last, metric, locale) })
							] }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
								t("sidebarQuotaTrendAverage"),
								" ",
								trendText(average, metric, locale)
							] })]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarTrendChart, {
							report,
							metric,
							style,
							locale,
							activeIndex,
							onActiveIndex: setActiveIndex
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: SidebarQuota_module_css_default.sidebarTrendAxis,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: dayText(report.byDay[0].day, locale) }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: report.byDay.length > 2 ? dayText(report.byDay[Math.floor(report.byDay.length / 2)].day, locale) : "" }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: dayText(report.byDay.at(-1).day, locale) })
							]
						})
					] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: SidebarQuota_module_css_default.sidebarTrendState,
						children: t("sidebarQuotaTrendUnavailable")
					})
				]
			});
		}
		function SidebarQuotaCard({ usageStore, readPool, readAnalytics, analyticsReady, quotaStyle, t, getLocale, accounts, activeRef, callingRef, analyticsOpen, onAnalyticsOpenChange, onViewAccount, variant, appearanceTheme, placementChrome, iconRef, rootRef }) {
			const { current, usage, failure, stale, refreshing, refresh } = useQuotaPolling(usageStore, accounts.length ? activeRef : void 0, false);
			const tabBaseId = (0, react.useId)();
			const [poolRefreshToken, setPoolRefreshToken] = (0, react.useState)(0);
			const tokens = useGoThemeTokens(appearanceTheme);
			const accountName = accounts.find((account) => account.apiKeyEnv === activeRef)?.name || t("accountDefault");
			const staleUpdated = stale && !failure && current ? ` · ${t("usageLastUpdated")} ${formatDateTime(current.updatedAt, getLocale?.(), {
				hour: "2-digit",
				minute: "2-digit"
			})}` : "";
			const label = usage ? `${t("usageRollingShort")} ${usage.rolling.percent}% · ${t("usageWeekShort")} ${usage.weekly.percent}% · ${t("usage_monthly")} ${usage.monthly.percent}%${failure || stale ? ` · ${t("usageStaleShort")}` : ""}${staleUpdated}${accounts.length > 0 ? ` · ${accountName}` : ""}` : `${failure ? t("usageUnavailable") : "…"}${accounts.length > 0 ? ` · ${accountName}` : ""}`;
			const locale = getLocale?.();
			const account = accounts.find((item) => item.apiKeyEnv === activeRef);
			const forecast = useMonthlyForecast(stale ? void 0 : usage, activeRef, JSON.stringify([activeRef, account?.id]));
			const [page, setPage] = (0, react.useState)("quota");
			const [range, setRange] = (0, react.useState)("7d");
			const [metric, setMetric] = (0, react.useState)("tokens");
			const available = useAnalyticsReady(analyticsReady);
			const { report, failure: trendError, loading: trendLoading, refresh: refreshTrend } = useAccountHistory(page === "trend" && variant === "sidebar" && !placementChrome?.collapsed && available, activeRef, range, readAnalytics);
			const refreshAll = () => {
				refresh();
				if (readPool && accounts.length > 1) setPoolRefreshToken((value) => value + 1);
				if (page === "trend") refreshTrend();
			};
			const statusBadge = failure ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: SidebarQuota_module_css_default.sidebarStatus,
				role: "status",
				title: failure.message,
				children: t("usageUnavailable")
			}) : !failure && stale && current ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: SidebarQuota_module_css_default.sidebarStatus,
				"data-stale": "",
				children: t("usageStaleShort")
			}) : null;
			const footer = readAnalytics || statusBadge ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: SidebarQuota_module_css_default.sidebarFoot,
				children: [readAnalytics ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: SidebarQuota_module_css_default.sidebarHistory,
					"aria-label": t("sidebarAnalytics"),
					"aria-haspopup": "dialog",
					onClick: () => {
						onAnalyticsOpenChange(true);
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChartIcon, {}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsOpen") }),
						statusBadge === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronRight$1, {}) : null
					]
				}) : null, statusBadge]
			}) : null;
			const poolSummary = (compact = false) => readPool && accounts.length > 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PoolSummary, {
				store: usageStore,
				read: readPool,
				accounts,
				activeRef,
				refreshToken: poolRefreshToken,
				t,
				compact
			}) : null;
			const quotaLine = (key, compact = false) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: SidebarQuota_module_css_default.sidebarQuotaLine,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: SidebarQuota_module_css_default.sidebarQuotaLineHead,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: SidebarQuota_module_css_default.sidebarWindowLabel,
							children: t(`usage_${key}`)
						}),
						!compact && usage ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", {
							className: SidebarQuota_module_css_default.sidebarResetText,
							children: resetCountdown(usage[key].resetsAt, t, true)
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
							className: SidebarQuota_module_css_default.sidebarQuotaPercent,
							"data-level": usage ? windowTone(usage[key]) : void 0,
							children: usage ? `${usage[key].percent}%` : failure ? "—" : "…"
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
					"aria-label": t(`usage_${key}`),
					max: 100,
					value: usage ? clampPercent(usage[key].percent) : 0,
					"data-level": usage ? windowTone(usage[key]) : void 0,
					className: key === "rolling" ? UsagePill_module_css_default.progressRolling : key === "weekly" ? UsagePill_module_css_default.progressWeekly : UsagePill_module_css_default.progressMonthly
				})]
			}, key);
			const compactRow = (key) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: SidebarQuota_module_css_default.sidebarCompactRow,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: SidebarQuota_module_css_default.sidebarWindowLabel,
						children: t(`usage_${key}`)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
						"aria-label": t(`usage_${key}`),
						max: 100,
						value: usage ? clampPercent(usage[key].percent) : 0,
						"data-level": usage ? windowTone(usage[key]) : void 0,
						className: key === "rolling" ? UsagePill_module_css_default.progressRolling : key === "weekly" ? UsagePill_module_css_default.progressWeekly : UsagePill_module_css_default.progressMonthly
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", {
						"data-level": usage ? windowTone(usage[key]) : void 0,
						children: usage ? `${usage[key].percent}%` : failure ? "—" : "…"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: usage ? resetCountdown(usage[key].resetsAt, t, true) : "" })
				]
			}, key);
			if (variant === "sidebar" && placementChrome?.floating && placementChrome.collapsed) {
				const monthlyTone = usage ? windowTone(usage.monthly) : "normal";
				const tone = worstTone(usage?.rolling, usage?.weekly, usage?.monthly);
				const warning = Boolean(failure || stale || tone !== "normal");
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: [UsagePill_module_css_default.root, SidebarQuota_module_css_default.sidebarRoot].join(" "),
					"data-wide": "true",
					ref: rootRef,
					style: themeStyle(tokens),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: SidebarQuota_module_css_default.sidebarCompactPill,
						role: "group",
						"aria-label": `${t("usageTitle")}: ${label}`,
						"data-stale": failure || stale ? "" : void 0,
						...dragSurfaceProps(placementChrome, t),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: UsagePill_module_css_default.pillStatus,
								"data-warning": warning ? "" : void 0,
								"data-level": failure || tone === "limited" ? "limited" : void 0,
								"aria-hidden": "true"
							}),
							usage ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: SidebarQuota_module_css_default.sidebarCompactReading,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: UsagePill_module_css_default.unit,
										children: [t("usageRollingShort"), " "]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: UsagePill_module_css_default.valTone,
										"data-level": windowTone(usage.rolling),
										children: [usage.rolling.percent, "%"]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.sep,
										children: " · "
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: UsagePill_module_css_default.unit,
										children: [t("usageWeekShort"), " "]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: UsagePill_module_css_default.valTone,
										"data-level": windowTone(usage.weekly),
										children: [usage.weekly.percent, "%"]
									}),
									monthlyTone !== "normal" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.sep,
										children: " · "
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: UsagePill_module_css_default.monthAlert,
										"data-level": monthlyTone,
										children: [
											t("usageMonthShort"),
											" ",
											usage.monthly.percent,
											"%"
										]
									})] }) : null,
									!failure && stale && current ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: UsagePill_module_css_default.stale,
										children: [" · ", t("usageStaleShort")]
									}) : null
								]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: SidebarQuota_module_css_default.sidebarCompactMuted,
								children: failure ? t("usageUnavailable") : "…"
							}),
							accounts.length > 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: SidebarQuota_module_css_default.sidebarCompactAccount,
								title: accountName,
								children: accountName
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: SidebarQuota_module_css_default.sidebarCompactActions,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarCollapseToggle, {
									chrome: placementChrome,
									t
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarPlacementToggle, {
									chrome: placementChrome,
									t
								})]
							})
						]
					})
				});
			}
			const iconOpensHistory = variant === "sidebar-icon" && readAnalytics !== void 0;
			const Trigger = iconOpensHistory ? "button" : "span";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: [UsagePill_module_css_default.root, SidebarQuota_module_css_default.sidebarRoot].join(" "),
				"data-wide": String(variant === "sidebar"),
				ref: rootRef,
				style: themeStyle(tokens),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Trigger, {
					type: iconOpensHistory ? "button" : void 0,
					role: !iconOpensHistory ? "group" : void 0,
					ref: iconOpensHistory ? iconRef : void 0,
					className: variant === "sidebar" ? SidebarQuota_module_css_default.sidebarCard : SidebarQuota_module_css_default.sidebarIcon,
					"data-floating": placementChrome?.floating ? "" : void 0,
					"data-quota-style": variant === "sidebar" ? quotaStyle : void 0,
					"aria-expanded": iconOpensHistory ? analyticsOpen : void 0,
					"aria-haspopup": iconOpensHistory ? "dialog" : void 0,
					"data-stale": failure || stale ? "" : void 0,
					"aria-label": iconOpensHistory ? t("sidebarAnalytics") : `${t("usageTitle")}: ${label}`,
					title: label,
					onClick: iconOpensHistory ? () => {
						onAnalyticsOpenChange(true);
					} : void 0,
					children: variant === "sidebar" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: SidebarQuota_module_css_default.sidebarHead,
						...dragSurfaceProps(placementChrome, t),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarPlacementTitle, {}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: SidebarQuota_module_css_default.sidebarHeadRight,
							children: [
								quotaStyle === "compact" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarQuickTabs, {
									page,
									onChange: setPage,
									t,
									idPrefix: tabBaseId
								}) : null,
								onViewAccount ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarAccountPicker, {
									accounts,
									activeRef,
									callingRef,
									accountName,
									fixed: placementChrome?.floating !== true,
									tokens,
									onSelect: onViewAccount,
									onReturnToMain: () => onViewAccount(),
									t
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: SidebarQuota_module_css_default.sidebarBadge,
									title: accountName,
									children: accounts.length ? accountName : "Go"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: SidebarQuota_module_css_default.sidebarRefresh,
									disabled: refreshing,
									"aria-label": t(refreshing ? "usageRefreshing" : "usageRefresh"),
									title: t(refreshing ? "usageRefreshing" : "usageRefresh"),
									onClick: refreshAll,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RefreshIcon$1, {})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarCollapseToggle, {
									chrome: placementChrome,
									t
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarPlacementToggle, {
									chrome: placementChrome,
									t
								})
							]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: SidebarQuota_module_css_default.sidebarCardBody,
						"data-quota-body": quotaStyle,
						children: [
							quotaStyle === "segmented" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarPageTabs, {
								page,
								onChange: setPage,
								t,
								idPrefix: tabBaseId
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: SidebarQuota_module_css_default.sidebarStage,
								"data-quota-stage": quotaStyle,
								role: "tabpanel",
								"aria-labelledby": `${tabBaseId}-tab-${page}`,
								children: page === "quota" ? quotaStyle === "segmented" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: SidebarQuota_module_css_default.sidebarQuotaPage,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: SidebarQuota_module_css_default.sidebarQuotaLines,
											children: USAGE_WINDOWS.map((key) => quotaLine(key))
										}),
										poolSummary(),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ForecastPanel, {
											forecast,
											t
										})
									]
								}) : quotaStyle === "gauge" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: SidebarQuota_module_css_default.sidebarQuotaPage,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: SidebarQuota_module_css_default.sidebarGaugeArea,
											children: [(() => {
												const monthlyPercent = usage ? clampPercent(usage.monthly.percent) : 0;
												const monthlyTone = usage ? windowTone(usage.monthly) : "normal";
												const circumference = 2 * Math.PI * 38;
												const dash = usage && (monthlyPercent > 0 || usage.monthly.status === "rate-limited") ? Math.max(circumference * .04, monthlyPercent / 100 * circumference) : 0;
												return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
													className: SidebarQuota_module_css_default.sidebarGaugeRing,
													"data-level": monthlyTone,
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
														className: SidebarQuota_module_css_default.sidebarGaugeSvg,
														viewBox: "0 0 92 92",
														"aria-hidden": "true",
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
															cx: "46",
															cy: "46",
															r: "38",
															className: SidebarQuota_module_css_default.sidebarGaugeTrack
														}), dash > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
															cx: "46",
															cy: "46",
															r: "38",
															className: SidebarQuota_module_css_default.sidebarGaugeArc,
															"data-level": monthlyTone,
															strokeDasharray: circumference.toFixed(2),
															strokeDashoffset: (circumference - dash).toFixed(2)
														}) : null]
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: SidebarQuota_module_css_default.sidebarGaugeCenter,
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: t("sidebarQuotaMonthlyPlan") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
															"data-level": monthlyTone,
															children: usage ? `${usage.monthly.percent}%` : failure ? "—" : "…"
														})]
													})]
												});
											})(), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: SidebarQuota_module_css_default.sidebarGaugeRows,
												children: [USAGE_WINDOWS.slice(0, 2).map((key) => quotaLine(key, true)), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", {
													className: SidebarQuota_module_css_default.sidebarCycleText,
													children: usage ? formatTranslated(t, "sidebarQuotaCycleRemaining", { reset: compactResetPhrase(usage.monthly.resetsAt, t) }) : ""
												})]
											})]
										}),
										poolSummary(),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ForecastPanel, {
											forecast,
											t
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
											className: SidebarQuota_module_css_default.srOnly,
											"aria-label": t("usage_monthly"),
											max: 100,
											value: usage ? usage.monthly.percent : 0
										})
									]
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: SidebarQuota_module_css_default.sidebarQuotaPage,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: SidebarQuota_module_css_default.sidebarCompactRows,
											children: USAGE_WINDOWS.map((key) => compactRow(key))
										}),
										poolSummary(true),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ForecastPanel, {
											forecast,
											t,
											compact: true
										})
									]
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: SidebarQuota_module_css_default.sidebarTrendPage,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarTrend, {
										report,
										failure: trendError,
										loading: trendLoading,
										range,
										metric,
										onRange: setRange,
										onMetric: setMetric,
										onRetry: refreshTrend,
										style: quotaStyle,
										t,
										locale
									})
								})
							}),
							quotaStyle === "gauge" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarPageTabs, {
								page,
								onChange: setPage,
								t,
								idPrefix: tabBaseId,
								bottom: true
							}) : null,
							footer
						]
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChartIcon, {})
				})
			});
		}
		// src/client/usage/UsageTrigger.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/usage/UsageTrigger.module.css", ".js9tlq_reading{min-width:0;font-family:var(--go-font);font-variant-numeric:tabular-nums;letter-spacing:-.01em;flex:none}.js9tlq_previewFrame{min-width:0;max-width:100%;display:inline-flex;position:relative}.js9tlq_monthlyBorder{z-index:2;pointer-events:none;width:100%;height:100%;display:block;position:absolute;inset:0;overflow:visible}.js9tlq_monthlyTrack{fill:none;stroke:var(--go-border);stroke-width:1px}.js9tlq_monthlyTrack[data-ghost=true]{stroke:color-mix(in srgb, var(--go-border) 42%, transparent)}.js9tlq_monthlyProgress{fill:none;stroke:var(--go-success);stroke-width:1.5px;stroke-linecap:round;transition:stroke-dasharray .25s,stroke .18s}.js9tlq_monthlyProgress[data-level=high]{stroke:var(--go-warning)}.js9tlq_monthlyProgress[data-level=limited]{stroke:var(--go-danger)}.js9tlq_limitMark{color:var(--go-danger);margin-left:2px;font-weight:600}.js9tlq_ring{flex:none;display:block;transform:rotate(-90deg)}.js9tlq_ringTrack{fill:none;stroke:var(--go-track)}.js9tlq_ringArc{fill:none;stroke-linecap:round;transition:stroke-dashoffset .25s,stroke .18s}.js9tlq_ringArc[data-role=rolling]{stroke:var(--go-accent)}.js9tlq_ringArc[data-role=weekly]{stroke:var(--go-success)}.js9tlq_ringArc[data-level=high]{stroke:var(--go-warning)}.js9tlq_ringArc[data-level=limited]{stroke:var(--go-danger)}.js9tlq_ringsGroup{flex:none;align-items:center;gap:6px;min-width:0;display:inline-flex}.js9tlq_ringItem{align-items:center;gap:4px;display:inline-flex}.js9tlq_fillTrack{pointer-events:none;position:absolute;inset:0}.js9tlq_fillBar{--fill-tone:var(--go-accent);background:color-mix(in srgb, var(--fill-tone) 18%, transparent);height:100%;transition:width .25s,background-color .18s;display:block}.js9tlq_fillBottomTrack{pointer-events:none;border-radius:99px;height:2px;position:absolute;bottom:4px;left:8px;right:8px;overflow:hidden}.js9tlq_fillBottom{border-radius:inherit;--fill-tone:var(--go-success);background:var(--fill-tone);height:100%;transition:width .25s,background-color .18s;display:block}.js9tlq_fillBar[data-level=high],.js9tlq_fillBottom[data-level=high]{--fill-tone:var(--go-warning)}.js9tlq_fillBar[data-level=limited],.js9tlq_fillBottom[data-level=limited]{--fill-tone:var(--go-danger)}.js9tlq_fillContent{z-index:1;align-items:center;gap:7px;min-width:0;max-width:100%;display:inline-flex;position:relative}.js9tlq_barsGroup{flex:none;align-items:center;gap:10px;min-width:0;display:inline-flex}.js9tlq_barItem{flex-direction:column;justify-content:center;gap:3px;min-width:48px;display:inline-flex}.js9tlq_barItem[data-kind=weekly]{min-width:38px}.js9tlq_barMeta{font-size:var(--go-fs-2xs);justify-content:space-between;align-items:baseline;gap:4px;line-height:1.05;display:flex}.js9tlq_barVal{font-family:var(--go-number-font);font-variant-numeric:tabular-nums;letter-spacing:-.025em}@media (prefers-reduced-motion:reduce){.js9tlq_ringArc,.js9tlq_fillBar,.js9tlq_fillBottom,.js9tlq_monthlyProgress{transition:none}}@media (forced-colors:active){.js9tlq_ring,.js9tlq_monthlyBorder{forced-color-adjust:none}.js9tlq_ringTrack,.js9tlq_monthlyTrack{stroke:canvastext;opacity:.25}.js9tlq_ringArc,.js9tlq_monthlyProgress{stroke:highlight}}@container (width<=460px){.js9tlq_reading[data-stale]:after,.js9tlq_ringsGroup[data-stale]:after,.js9tlq_barsGroup[data-stale]:after{content:\"*\"}}@container (width<=360px){.js9tlq_barItem,.js9tlq_barItem[data-kind=weekly]{min-width:34px}}");
		var UsageTrigger_module_css_default = {
			"barItem": "js9tlq_barItem",
			"barMeta": "js9tlq_barMeta",
			"barVal": "js9tlq_barVal",
			"barsGroup": "js9tlq_barsGroup",
			"fillBar": "js9tlq_fillBar",
			"fillBottom": "js9tlq_fillBottom",
			"fillBottomTrack": "js9tlq_fillBottomTrack",
			"fillContent": "js9tlq_fillContent",
			"fillTrack": "js9tlq_fillTrack",
			"limitMark": "js9tlq_limitMark",
			"monthlyBorder": "js9tlq_monthlyBorder",
			"monthlyProgress": "js9tlq_monthlyProgress",
			"monthlyTrack": "js9tlq_monthlyTrack",
			"previewFrame": "js9tlq_previewFrame",
			"reading": "js9tlq_reading",
			"ring": "js9tlq_ring",
			"ringArc": "js9tlq_ringArc",
			"ringItem": "js9tlq_ringItem",
			"ringTrack": "js9tlq_ringTrack",
			"ringsGroup": "js9tlq_ringsGroup"
		};
		// src/client/usage/UsageTrigger.tsx
		function ringArc(radius, percent) {
			const circumference = 2 * Math.PI * radius;
			const clamped = clampPercent(percent);
			const dash = clamped === 0 ? 0 : Math.max(circumference * .045, clamped / 100 * circumference);
			return {
				c: circumference.toFixed(2),
				offset: (circumference - dash).toFixed(2)
			};
		}
		function MiniRing({ window, role, size = 14, stroke = 2 }) {
			const radius = (size - stroke) / 2;
			const center = size / 2;
			const tone = windowTone(window);
			const { c, offset } = ringArc(radius, window.percent);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				className: UsageTrigger_module_css_default.ring,
				width: size,
				height: size,
				viewBox: `0 0 ${size} ${size}`,
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: center,
					cy: center,
					r: radius,
					className: UsageTrigger_module_css_default.ringTrack,
					strokeWidth: stroke
				}), window.percent > 0 || window.status === "rate-limited" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: center,
					cy: center,
					r: radius,
					className: UsageTrigger_module_css_default.ringArc,
					"data-role": role,
					"data-level": tone,
					strokeWidth: stroke,
					strokeDasharray: c,
					strokeDashoffset: offset
				}) : null]
			});
		}
		function ConcentricRings({ rolling, weekly, size = 18 }) {
			const center = size / 2;
			const outerR = center - 2;
			const innerR = outerR - 3.1;
			const outer = ringArc(outerR, rolling.percent);
			const inner = ringArc(innerR, weekly.percent);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				className: UsageTrigger_module_css_default.ring,
				width: size,
				height: size,
				viewBox: `0 0 ${size} ${size}`,
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: center,
						cy: center,
						r: outerR,
						className: UsageTrigger_module_css_default.ringTrack,
						strokeWidth: 2
					}),
					rolling.percent > 0 || rolling.status === "rate-limited" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: center,
						cy: center,
						r: outerR,
						className: UsageTrigger_module_css_default.ringArc,
						"data-role": "rolling",
						"data-level": windowTone(rolling),
						strokeWidth: 2,
						strokeDasharray: outer.c,
						strokeDashoffset: outer.offset
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: center,
						cy: center,
						r: innerR,
						className: UsageTrigger_module_css_default.ringTrack,
						strokeWidth: 2
					}),
					weekly.percent > 0 || weekly.status === "rate-limited" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: center,
						cy: center,
						r: innerR,
						className: UsageTrigger_module_css_default.ringArc,
						"data-role": "weekly",
						"data-level": windowTone(weekly),
						strokeWidth: 2,
						strokeDasharray: inner.c,
						strokeDashoffset: inner.offset
					}) : null
				]
			});
		}
		function LimitMark({ window }) {
			return window.status === "rate-limited" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: UsageTrigger_module_css_default.limitMark,
				"aria-hidden": "true",
				children: "!"
			}) : null;
		}
		function UsageTriggerSuffix({ stale, staleLabel, fallback, fallbackLabel, accountName }) {
			const sepClass = `${UsagePill_module_css_default.sep} ${UsagePill_module_css_default.suffixSep}`;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				stale && staleLabel ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: UsagePill_module_css_default.stale,
					children: [" · ", staleLabel]
				}) : null,
				fallback && fallbackLabel ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: UsagePill_module_css_default.fallback,
					children: [" · ", fallbackLabel]
				}) : null,
				accountName ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: `${sepClass} ${UsagePill_module_css_default.accountSep}`,
					children: " · "
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: UsagePill_module_css_default.account,
					children: accountName
				})] }) : null
			] });
		}
		function monthlyBorderPath(width, height, stroke, radius) {
			const inset = stroke / 2;
			const x = inset;
			const y = inset;
			const w = width - stroke;
			const h = height - stroke;
			if (w <= 0 || h <= 0) return "";
			const r = Math.max(.01, Math.min(radius - stroke / 2, w / 2, h / 2));
			const n = (value) => Number(value.toFixed(2));
			return [
				`M ${n(x + w / 2)} ${n(y)}`,
				`L ${n(x + r)} ${n(y)}`,
				`A ${n(r)} ${n(r)} 0 0 0 ${n(x)} ${n(y + r)}`,
				`L ${n(x)} ${n(y + h - r)}`,
				`A ${n(r)} ${n(r)} 0 0 0 ${n(x + r)} ${n(y + h)}`,
				`L ${n(x + w - r)} ${n(y + h)}`,
				`A ${n(r)} ${n(r)} 0 0 0 ${n(x + w)} ${n(y + h - r)}`,
				`L ${n(x + w)} ${n(y + r)}`,
				`A ${n(r)} ${n(r)} 0 0 0 ${n(x + w - r)} ${n(y)}`,
				"Z"
			].join(" ");
		}
		function MonthlyBorder({ monthly, active, track, measureKey }) {
			const ref = (0, react.useRef)(null);
			const [size, setSize] = (0, react.useState)({
				width: 0,
				height: 0,
				radius: null
			});
			const percent = monthly ? usedPercent(monthly) : 0;
			const visible = Boolean(active && monthly && (track || percent > 0));
			const measure = (0, react.useCallback)(() => {
				const node = ref.current;
				if (!node) return;
				const target = node.parentElement?.querySelector("[data-pill-style]") ?? node;
				const rect = target.getBoundingClientRect();
				const width = Math.round(rect.width * 100) / 100;
				const height = Math.round(rect.height * 100) / 100;
				if (width <= 0 || height <= 0) return;
				const computed = getComputedStyle(target);
				const parsed = Number.parseFloat(computed.borderTopLeftRadius);
				const radius = Number.isFinite(parsed) ? parsed : Math.min(width, height) / 2;
				setSize((previous) => previous.width === width && previous.height === height && previous.radius === radius ? previous : {
					width,
					height,
					radius
				});
			}, []);
			(0, react.useLayoutEffect)(() => {
				if (!visible) return;
				const node = ref.current;
				if (!node) return;
				const target = node.parentElement?.querySelector("[data-pill-style]") ?? node;
				const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : void 0;
				if (observer) try {
					observer.observe(target, { box: "border-box" });
				} catch {
					observer.observe(target);
				}
				window.addEventListener("resize", measure);
				return () => {
					observer?.disconnect();
					window.removeEventListener("resize", measure);
				};
			}, [visible, measure]);
			(0, react.useLayoutEffect)(() => {
				if (visible) measure();
			}, [
				visible,
				track,
				measureKey,
				measure
			]);
			if (!visible || !monthly) return null;
			const width = size.width > 0 ? size.width : 120;
			const height = size.height > 0 ? size.height : 28;
			const radius = size.radius ?? Math.min(width, height) / 2;
			const trackPath = monthlyBorderPath(width, height, 1, radius);
			const progressPath = monthlyBorderPath(width, height, 1.5, radius);
			if (!progressPath || !trackPath) return null;
			const showGhostTrack = !track && percent > 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				ref,
				className: UsageTrigger_module_css_default.monthlyBorder,
				viewBox: `0 0 ${width} ${height}`,
				"aria-hidden": "true",
				children: [track || showGhostTrack ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					className: UsageTrigger_module_css_default.monthlyTrack,
					"data-ghost": showGhostTrack ? "true" : void 0,
					d: trackPath,
					pathLength: 100
				}) : null, percent > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					className: UsageTrigger_module_css_default.monthlyProgress,
					d: progressPath,
					pathLength: 100,
					"data-level": windowTone(monthly),
					strokeDasharray: `${percent} 100`
				}) : null]
			});
		}
		function UsageTriggerContent(props) {
			const { style, rolling, weekly, monthly, rollingShort, weekShort, stale, fallback } = props;
			const tone = worstTone(rolling, weekly, monthly);
			const warning = Boolean(stale || fallback) || tone !== "normal";
			const suffix = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UsageTriggerSuffix, { ...props });
			if (style === "concentric") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConcentricRings, {
					rolling,
					weekly
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: UsageTrigger_module_css_default.reading,
					"data-stale": stale ? "" : void 0,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: UsagePill_module_css_default.valTone,
							"data-level": windowTone(rolling),
							children: [
								rolling.percent,
								"%",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LimitMark, { window: rolling })
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: UsagePill_module_css_default.sep,
							children: " / "
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: UsagePill_module_css_default.valTone,
							"data-level": windowTone(weekly),
							children: [
								weekly.percent,
								"%",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LimitMark, { window: weekly })
							]
						})
					]
				}),
				suffix
			] });
			if (style === "rings") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: UsageTrigger_module_css_default.ringsGroup,
				"data-stale": stale ? "" : void 0,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: UsageTrigger_module_css_default.ringItem,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MiniRing, {
							window: rolling,
							role: "rolling"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: `${UsageTrigger_module_css_default.reading} ${UsagePill_module_css_default.valTone}`,
							"data-level": windowTone(rolling),
							children: [
								rolling.percent,
								"%",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LimitMark, { window: rolling })
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: UsagePill_module_css_default.sep,
						children: "·"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: UsageTrigger_module_css_default.ringItem,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MiniRing, {
							window: weekly,
							role: "weekly"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: `${UsageTrigger_module_css_default.reading} ${UsagePill_module_css_default.valTone}`,
							"data-level": windowTone(weekly),
							children: [
								weekly.percent,
								"%",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LimitMark, { window: weekly })
							]
						})]
					})
				]
			}), suffix] });
			if (style === "bars") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: UsageTrigger_module_css_default.barsGroup,
				"data-stale": stale ? "" : void 0,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: UsageTrigger_module_css_default.barItem,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: UsageTrigger_module_css_default.barMeta,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: UsagePill_module_css_default.unit,
							children: rollingShort
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: `${UsageTrigger_module_css_default.barVal} ${UsagePill_module_css_default.valTone}`,
							"data-level": windowTone(rolling),
							children: [
								rolling.percent,
								"%",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LimitMark, { window: rolling })
							]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
						className: [
							UsagePill_module_css_default.miniProgress,
							UsagePill_module_css_default.progressRolling,
							usageLevel(rolling)
						].filter(Boolean).join(" "),
						max: 100,
						value: clampPercent(rolling.percent),
						"aria-hidden": "true"
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: UsageTrigger_module_css_default.barItem,
					"data-kind": "weekly",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: UsageTrigger_module_css_default.barMeta,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: UsagePill_module_css_default.unit,
							children: weekShort
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: `${UsageTrigger_module_css_default.barVal} ${UsagePill_module_css_default.valTone}`,
							"data-level": windowTone(weekly),
							children: [
								weekly.percent,
								"%",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LimitMark, { window: weekly })
							]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
						className: [
							UsagePill_module_css_default.miniProgress,
							UsagePill_module_css_default.progressWeekly,
							usageLevel(weekly)
						].filter(Boolean).join(" "),
						max: 100,
						value: clampPercent(weekly.percent),
						"aria-hidden": "true"
					})]
				})]
			}), suffix] });
			const reading = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: UsagePill_module_css_default.pillStatus,
					"data-warning": warning ? "" : void 0,
					"data-level": tone === "limited" ? "limited" : void 0,
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: UsageTrigger_module_css_default.reading,
					"data-stale": stale ? "" : void 0,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: UsagePill_module_css_default.unit,
							children: [rollingShort, " "]
						}),
						rolling.percent,
						"%",
						" · ",
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: UsagePill_module_css_default.unit,
							children: [weekShort, " "]
						}),
						weekly.percent,
						"%"
					]
				}),
				suffix
			] });
			if (style === "fill") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: UsageTrigger_module_css_default.fillTrack,
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: UsageTrigger_module_css_default.fillBar,
						"data-level": windowTone(rolling),
						style: { width: `${clampPercent(rolling.percent)}%` }
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: UsageTrigger_module_css_default.fillBottomTrack,
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: UsageTrigger_module_css_default.fillBottom,
						"data-level": windowTone(weekly),
						style: { width: `${clampPercent(weekly.percent)}%` }
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: UsageTrigger_module_css_default.fillContent,
					children: reading
				})
			] });
			return reading;
		}
		const PREVIEW_WINDOWS = {
			rolling: {
				status: "ok",
				percent: 24,
				resetsAt: "2026-11-17T00:00:00Z"
			},
			weekly: {
				status: "ok",
				percent: 48,
				resetsAt: "2026-11-24T00:00:00Z"
			}
		};
		function UsageTriggerPreview({ style, border, monthlyBorder = DEFAULT_USAGE_PILL_MONTHLY_BORDER, rollingShort, weekShort, rolling, weekly, monthly, accountName, className, measureKey }) {
			const monthlyUsed = monthly ? usedPercent(monthly) : 0;
			const monthlyBorderActive = Boolean(monthly && monthlyBorder !== "off" && (monthlyBorder === "always" || monthlyUsed > 50));
			const monthlyStrokeDrawn = Boolean(monthlyBorderActive && (border || monthlyUsed > 0));
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: UsageTrigger_module_css_default.previewFrame,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: [
						UsagePill_module_css_default.trigger,
						!border ? UsagePill_module_css_default.borderless : void 0,
						className
					].filter(Boolean).join(" "),
					"data-pill-style": style,
					"data-pill-border": String(border),
					"data-monthly-border": monthlyBorderActive ? "" : void 0,
					"data-monthly-stroke": monthlyStrokeDrawn ? "" : void 0,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UsageTriggerContent, {
						style,
						rolling: rolling ?? PREVIEW_WINDOWS.rolling,
						weekly: weekly ?? PREVIEW_WINDOWS.weekly,
						monthly,
						rollingShort,
						weekShort,
						accountName
					})
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MonthlyBorder, {
					monthly,
					active: monthlyBorderActive,
					track: border,
					measureKey: `${style}:${String(border)}:${measureKey ?? ""}`
				})]
			});
		}
		// src/client/usage/UsageAccountList.tsx
		function AccountQuota({ usageStore, accountRef, current, t, panelStyle, compactPopover }) {
			const snapshot = useUsageSnapshot(usageStore, accountRef);
			(0, react.useEffect)(() => {
				if (!current) usageStore.readAccount(accountRef).catch(() => {});
			}, [
				usageStore,
				accountRef,
				current
			]);
			const usage = current ?? snapshot?.reading?.usage;
			if (!usage) return snapshot?.failure ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: UsagePill_module_css_default.optionQuotaFailed,
				children: t("usageUnavailable")
			}) : null;
			const level = worstTone(usage.rolling, usage.weekly, usage.monthly);
			const rollingTone = windowTone(usage.rolling);
			const weeklyTone = windowTone(usage.weekly);
			if (compactPopover && panelStyle === "tonal") {
				const rollingWidth = usage.rolling.percent > 0 ? Math.max(8, clampPercent(usage.rolling.percent)) : 0;
				const weeklyWidth = usage.weekly.percent > 0 ? Math.max(8, clampPercent(usage.weekly.percent)) : 0;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: UsagePill_module_css_default.optionQuota,
					"data-level": level,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: UsagePill_module_css_default.optionMiniItem,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("usageRollingShort") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: UsagePill_module_css_default.optionMiniTrack,
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: UsagePill_module_css_default.optionMiniFill,
									"data-level": rollingTone,
									style: { width: `${rollingWidth}%` }
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [usage.rolling.percent, "%"] })
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: UsagePill_module_css_default.optionMiniItem,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("usageWeekShort") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: UsagePill_module_css_default.optionMiniTrack,
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: UsagePill_module_css_default.optionMiniFill,
									"data-role": "weekly",
									"data-level": weeklyTone,
									style: { width: `${weeklyWidth}%` }
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [usage.weekly.percent, "%"] })
						]
					})]
				});
			}
			if (compactPopover && panelStyle === "segmented") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: UsagePill_module_css_default.optionQuota,
				"data-level": level,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
						t("usageRollingShort"),
						" ",
						usage.rolling.percent,
						"%"
					] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: UsagePill_module_css_default.optionQuotaSep,
						"aria-hidden": "true",
						children: "/"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
						t("usageWeekShort"),
						" ",
						usage.weekly.percent,
						"%"
					] })
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: UsagePill_module_css_default.optionQuota,
				"data-level": level,
				children: [
					t("usageRollingShort"),
					" ",
					usage.rolling.percent,
					"% · ",
					t("usageWeekShort"),
					" ",
					usage.weekly.percent,
					"%"
				]
			});
		}
		function accountInitial(name) {
			const first = Array.from(name.trim())[0];
			return first ? first.toUpperCase() : "G";
		}
		function UsageAccountList({ single, usageStore, accounts, activeRef, usage, switching, switchFailed, switchTo, onBack, t, variant = "panel", panelStyle = DEFAULT_USAGE_PANEL_STYLE, listId, popoverStyle, popoverRef }) {
			const listRef = (0, react.useRef)(null);
			const onBackRef = (0, react.useRef)(onBack);
			onBackRef.current = onBack;
			const selected = Math.max(0, accounts.findIndex((account) => account.apiKeyEnv === activeRef));
			const [roving, setRovingIndex] = (0, react.useState)(selected);
			(0, react.useEffect)(() => {
				setRovingIndex(selected);
				listRef.current?.querySelectorAll("[role=\"option\"]")[selected]?.focus();
			}, [selected]);
			(0, react.useEffect)(() => {
				const onKeyDown = (event) => {
					if (event.defaultPrevented || event.key !== "Escape") return;
					if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
					const target = event.target;
					if (!target || !listRef.current?.contains(target)) return;
					event.preventDefault();
					event.stopPropagation();
					onBackRef.current();
				};
				document.addEventListener("keydown", onKeyDown, { capture: true });
				return () => {
					document.removeEventListener("keydown", onKeyDown, { capture: true });
				};
			}, []);
			const compactPopover = variant === "popover";
			const content = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				compactPopover ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: UsagePill_module_css_default.popoverHead,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(single ? "singleSwitch" : panelStyle === "precision" ? "accountSwitchPopoverTitle" : "accountSwitchTitle") }), panelStyle === "precision" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: UsagePill_module_css_default.popoverCount,
						children: formatTranslated(t, "accountSwitchCount", { count: accounts.length })
					}) : null]
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: UsagePill_module_css_default.panelHead,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: UsagePill_module_css_default.back,
						"aria-label": t("accountSwitchBack"),
						onClick: onBack,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronLeft, {})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t(single ? "singleSwitch" : "accountSwitchTitle") })]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					ref: listRef,
					id: listId,
					className: UsagePill_module_css_default.list,
					role: "listbox",
					"aria-label": t(single ? "singleSwitch" : "accountSwitchTitle"),
					"aria-orientation": "vertical",
					onKeyDown: (event) => {
						if (event.key === "Escape") {
							if (!event.defaultPrevented) {
								event.preventDefault();
								event.stopPropagation();
								onBack();
							}
							return;
						}
						const options = Array.from(event.currentTarget.querySelectorAll("[role=\"option\"]"));
						if (!options.length) return;
						const focused = options.findIndex((option) => option === document.activeElement);
						const at = focused >= 0 ? focused : Math.min(roving, options.length - 1);
						const next = event.key === "ArrowDown" ? (at + 1) % options.length : event.key === "ArrowUp" ? (at - 1 + options.length) % options.length : event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : -1;
						if (next < 0) return;
						event.preventDefault();
						setRovingIndex(next);
						options[next]?.focus();
					},
					children: accounts.map((account, index) => {
						const displayName = account.name || t("accountDefault");
						const isSelected = account.apiKeyEnv === activeRef;
						const quota = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AccountQuota, {
							usageStore,
							accountRef: account.apiKeyEnv,
							t,
							panelStyle,
							compactPopover,
							current: isSelected ? usage : void 0
						});
						return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react.Fragment, { children: [index ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: UsagePill_module_css_default.divider }) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "option",
							"aria-selected": isSelected,
							"data-selected": isSelected ? "" : void 0,
							className: UsagePill_module_css_default.option,
							disabled: switching,
							tabIndex: index === roving ? 0 : -1,
							onFocus: () => {
								setRovingIndex(index);
							},
							onClick: () => {
								switchTo(account.apiKeyEnv);
							},
							children: [
								compactPopover && panelStyle === "tonal" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: UsagePill_module_css_default.optionAvatar,
									"aria-hidden": "true",
									children: accountInitial(displayName)
								}) : compactPopover ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: UsagePill_module_css_default.optionDot,
									"aria-hidden": "true"
								}) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: UsagePill_module_css_default.optionMain,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.optionName,
										children: displayName
									}), compactPopover ? quota : null]
								}),
								compactPopover ? null : quota,
								compactPopover ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: UsagePill_module_css_default.optionCheckSlot,
									"aria-hidden": "true",
									children: isSelected ? panelStyle === "tonal" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.tickBadge,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tick, {})
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tick, {}) : null
								}) : isSelected ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tick, {}) : null
							]
						})] }, account.id);
					})
				}),
				switchFailed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: UsagePill_module_css_default.warning,
					role: "alert",
					children: t("accountSwitchFailed")
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: compactPopover ? UsagePill_module_css_default.popoverFoot : UsagePill_module_css_default.hint,
					children: t(single ? "singleSwitchHint" : "accountSwitchHint")
				})
			] });
			if (compactPopover) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: popoverRef,
				className: UsagePill_module_css_default.accountPopover,
				"data-panel-style": panelStyle,
				style: popoverStyle,
				children: content
			});
			return content;
		}
		// src/client/usage/UsageDetails.tsx
		function tonalDotColor(key, tone) {
			if (tone === "limited") return "var(--go-danger)";
			if (tone === "high") return "var(--go-warning)";
			if (key === "weekly") return "color-mix(in srgb, var(--go-success) 78%, var(--go-surface))";
			if (key === "monthly") return "color-mix(in srgb, var(--go-quota-monthly) 78%, var(--go-surface))";
			return "color-mix(in srgb, var(--go-accent) 82%, var(--go-surface))";
		}
		function UsageDetails({ usage, t, getLocale, panelStyle = DEFAULT_USAGE_PANEL_STYLE }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: UsagePill_module_css_default.windows,
				children: USAGE_WINDOWS.map((key) => {
					const win = usage[key];
					const tone = windowTone(win);
					const clamped = clampPercent(win.percent);
					const progressClass = [usageLevel(win), key === "rolling" ? UsagePill_module_css_default.progressRolling : key === "weekly" ? UsagePill_module_css_default.progressWeekly : UsagePill_module_css_default.progressMonthly].filter(Boolean).join(" ");
					const resetText = resetCountdown(win.resetsAt, t);
					const filled = clamped === 0 ? 0 : Math.min(20, Math.max(1, Math.round(clamped / 100 * 20)));
					return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: UsagePill_module_css_default.win,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: UsagePill_module_css_default.meta,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: UsagePill_module_css_default.metaLeft,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: UsagePill_module_css_default.winLabelRow,
										children: [
											panelStyle === "tonal" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: UsagePill_module_css_default.winDot,
												style: { "--go-dot-color": tonalDotColor(key, tone) },
												"aria-hidden": "true"
											}) : null,
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: UsagePill_module_css_default.winLabel,
												children: t(`usage_${key}`)
											}),
											panelStyle === "tonal" && win.status === "rate-limited" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: UsagePill_module_css_default.winBadge,
												children: t("usageLimited")
											}) : null
										]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.winReset,
										title: `${t("usageResets")} ${panelDateTime(win.resetsAt, getLocale?.())}`,
										children: panelStyle === "segmented" ? `· ${resetText}` : resetText
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", {
									className: UsagePill_module_css_default.winPercent,
									"data-level": tone === "normal" ? void 0 : tone,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: win.percent }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.winPercentUnit,
										children: "%"
									})]
								})]
							}),
							panelStyle === "segmented" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
								className: [progressClass, UsagePill_module_css_default.srOnly].join(" "),
								"aria-label": t(`usage_${key}`),
								max: 100,
								value: clamped
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: UsagePill_module_css_default.segBar,
								"aria-hidden": "true",
								children: Array.from({ length: 20 }, (_, index) => {
									const active = index < filled;
									const opacity = active ? (.72 + index / Math.max(1, filled - 1) * .28).toFixed(2) : void 0;
									return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.segCell,
										"data-active": active ? "true" : void 0,
										"data-level": tone === "normal" ? void 0 : tone,
										style: opacity ? { opacity } : void 0
									}, index);
								})
							})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: UsagePill_module_css_default.trackWrap,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
									className: progressClass,
									"aria-label": t(`usage_${key}`),
									max: 100,
									value: clamped
								})
							}),
							win.status === "rate-limited" && panelStyle !== "tonal" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: UsagePill_module_css_default.limitedText,
								children: t("usageLimited")
							}) : null
						]
					}, key);
				})
			});
		}
		// src/client/usage/UsagePill.tsx
		const focusableSelector = "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])";
		function UsagePill({ directory, settings, usageStore, openUsagePage, sessionId, sessionAccount, ...props }) {
			const state = (0, react.useSyncExternalStore)(directory.subscribe, directory.getSnapshot, directory.getSnapshot);
			const config = useSettingsSnapshot(settings);
			const credentialRevision = useUsageRevision(usageStore);
			const [analyticsOpen, setAnalyticsOpen] = (0, react.useState)(false);
			const provider = state.current?.provider;
			const mode = config.value?.usageDisplay ?? "auto";
			const appearanceTheme = config.value?.appearanceTheme ?? "native";
			const visible = config.status === "ready" && config.value?.enabled !== false && (mode === "always" || mode === "auto" && provider === "dsh-opencode-go");
			const cfg = config.value ?? {};
			const single = accountModeOf(cfg) === "single";
			const accounts = single ? visibleAccounts(cfg) : enabledAccounts(cfg);
			const defaultRef = previewRefOf(config.value ?? {});
			const callingRef = !single && sessionAccount && accounts.some((account) => account.apiKeyEnv === sessionAccount.ref) ? sessionAccount.ref : defaultRef;
			const explicitRef = (single || sessionId !== void 0) && accounts.length ? callingRef : void 0;
			const openAnalytics = (0, react.useCallback)((next) => {
				if (next && openUsagePage?.(callingRef) === true) return;
				setAnalyticsOpen(next);
			}, [callingRef, openUsagePage]);
			if (!visible || !accounts.length && config.value?.accounts?.length) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(HostSchemeProvider, {
				source: props.hostScheme,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComposerUsagePill, {
					usageStore,
					usageRef: explicitRef,
					readAnalytics: props.readAnalytics,
					t: props.t,
					getLocale: props.getLocale,
					accounts,
					single,
					callingRef,
					selectAccount: props.selectAccount,
					enableSmartRouting: props.enableSmartRouting,
					sessionNotice: sessionAccount?.notice,
					pillStyle: config.value?.usagePillStyle ?? "badge",
					panelStyle: resolveUsagePanelStyle(config.value?.usagePanelStyle),
					pillBorder: config.value?.usagePillBorder ?? true,
					pillBorderMode: resolveUsagePillMonthlyBorder(config.value?.usagePillMonthlyBorder),
					appearanceTheme,
					onAnalyticsOpenChange: openAnalytics
				}), props.readAnalytics ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsDialog, {
					open: analyticsOpen,
					onClose: () => {
						setAnalyticsOpen(false);
					},
					analyticsReady: props.analyticsReady,
					readAnalytics: props.readAnalytics,
					usageStore,
					accounts,
					activeRef: callingRef,
					contextKey: JSON.stringify([
						credentialRevision,
						config.value?.baseURL,
						config.value?.proxyURL
					]),
					theme: appearanceTheme,
					t: props.t,
					getLocale: props.getLocale
				}) : null]
			});
		}
		function ComposerUsagePill({ usageStore, usageRef, readAnalytics, t, getLocale, accounts, callingRef, single, sessionNotice, selectAccount, enableSmartRouting, onAnalyticsOpenChange, pillStyle, panelStyle, pillBorder, pillBorderMode, appearanceTheme }) {
			const { current, usage, failure, stale, refreshing, refresh } = useQuotaPolling(usageStore, usageRef, true);
			const [open, setOpen] = (0, react.useState)(false);
			const [switching, setSwitching] = (0, react.useState)(false);
			const [switchFailed, setSwitchFailed] = (0, react.useState)(false);
			const [view, setView] = (0, react.useState)("usage");
			const [position, setPosition] = (0, react.useState)({
				left: 12,
				bottom: 12
			});
			const [accountPosition, setAccountPosition] = (0, react.useState)({
				left: 12,
				top: 12
			});
			const tokens = useGoThemeTokens(appearanceTheme);
			const root = (0, react.useRef)(null);
			const triggerRef = (0, react.useRef)(null);
			const panelRef = (0, react.useRef)(null);
			const accountChipRef = (0, react.useRef)(null);
			const accountPopoverRef = (0, react.useRef)(null);
			const wasAccountsOpen = (0, react.useRef)(false);
			const panelId = (0, react.useId)();
			const accountListId = (0, react.useId)();
			const focusTrigger = (0, react.useCallback)(() => {
				triggerRef.current?.focus();
			}, []);
			const notice = single ? void 0 : sessionNotice ?? usage?.lastSwitch ?? failure?.lastSwitch;
			const accountName = accounts.find((account) => account.apiKeyEnv === callingRef)?.name || t(single && !callingRef ? "singleChoose" : "accountDefault");
			const canPick = accounts.length > 1 || single && !callingRef && accounts.length > 0;
			const accountsView = view === "accounts" && canPick;
			const statusTone = failure ? "limited" : worstTone(usage?.rolling, usage?.weekly, usage?.monthly);
			(0, react.useEffect)(() => {
				setSwitchFailed(false);
			}, [callingRef]);
			(0, react.useEffect)(() => {
				if (!open) return;
				let pointerDismissed = false;
				const isInsidePanel = (target) => Boolean(target && (root.current?.contains(target) || panelRef.current?.contains(target) || accountPopoverRef.current?.contains(target)));
				const dismissOutside = (event) => {
					if (pointerDismissed) return;
					const target = event.target;
					if (isInsidePanel(target)) {
						if (accountsView && target && !accountPopoverRef.current?.contains(target) && !accountChipRef.current?.contains(target)) {
							pointerDismissed = true;
							setView("usage");
						}
						return;
					}
					pointerDismissed = true;
					const clickedFocusable = target?.closest?.("a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [contenteditable=\"true\"], [contenteditable=\"\"], [tabindex]:not([tabindex=\"-1\"])") != null;
					setOpen(false);
					if (!clickedFocusable) focusTrigger();
				};
				const onFocusIn = (event) => {
					const target = event.target;
					if (!target || isInsidePanel(target)) return;
					setOpen(false);
				};
				const key = (event) => {
					if (event.defaultPrevented || event.key !== "Escape") return;
					if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
					event.preventDefault();
					event.stopPropagation();
					if (accountsView) {
						setView("usage");
						return;
					}
					pointerDismissed = true;
					setOpen(false);
					focusTrigger();
				};
				document.addEventListener("pointerdown", dismissOutside);
				document.addEventListener("mousedown", dismissOutside);
				document.addEventListener("focusin", onFocusIn);
				document.addEventListener("keydown", key, { capture: true });
				return () => {
					document.removeEventListener("pointerdown", dismissOutside);
					document.removeEventListener("mousedown", dismissOutside);
					document.removeEventListener("focusin", onFocusIn);
					document.removeEventListener("keydown", key, { capture: true });
				};
			}, [
				open,
				accountsView,
				focusTrigger
			]);
			(0, react.useEffect)(() => {
				const panel = panelRef.current;
				if (open && !accountsView && panel) {
					if (wasAccountsOpen.current) accountChipRef.current?.focus();
					else (panel.querySelector(focusableSelector) ?? panel).focus();
				}
				wasAccountsOpen.current = open && accountsView;
			}, [open, accountsView]);
			(0, react.useLayoutEffect)(() => {
				if (!open) return;
				const place = () => {
					const trigger = triggerRef.current;
					const panel = panelRef.current;
					if (!trigger || typeof window === "undefined") return;
					const rootEl = root.current;
					if (rootEl && getComputedStyle(rootEl).display === "none") {
						setOpen(false);
						return;
					}
					const rect = trigger.getBoundingClientRect();
					const margin = 12;
					const gap = 9;
					const panelRect = panel?.getBoundingClientRect();
					const width = panelRect && panelRect.width > 0 ? panelRect.width : Math.min(352, Math.max(0, window.innerWidth - 24));
					const left = Math.round(Math.max(margin, Math.min(window.innerWidth - width - margin, rect.right - width)));
					const above = rect.top - gap - margin;
					const below = window.innerHeight - rect.bottom - gap - margin;
					const panelHeight = panelRect?.height ?? 0;
					const flip = panelHeight > 0 ? panelHeight > above && below > above : above < 240 && below > above;
					const maxHeight = Math.max(0, Math.min(Math.round(window.innerHeight * .72), Math.round(flip ? below : above)));
					const anchor = flip ? { top: Math.round(Math.max(margin, rect.bottom + gap)) } : { bottom: Math.round(Math.max(margin, window.innerHeight - rect.top + gap)) };
					setPosition((previous) => previous.left === left && previous.top === anchor.top && previous.bottom === anchor.bottom && previous.maxHeight === maxHeight ? previous : {
						left,
						...anchor,
						maxHeight
					});
				};
				place();
				const observer = typeof ResizeObserver === "function" ? new ResizeObserver(place) : void 0;
				if (triggerRef.current) observer?.observe(triggerRef.current);
				if (panelRef.current) observer?.observe(panelRef.current);
				window.addEventListener("resize", place);
				const onScroll = (event) => {
					if (event.target instanceof Node && panelRef.current?.contains(event.target)) return;
					place();
				};
				window.addEventListener("scroll", onScroll, true);
				return () => {
					observer?.disconnect();
					window.removeEventListener("resize", place);
					window.removeEventListener("scroll", onScroll, true);
				};
			}, [open, panelStyle]);
			(0, react.useLayoutEffect)(() => {
				if (!open || !accountsView) return;
				const placeAccountPopover = () => {
					const chip = accountChipRef.current;
					const popover = accountPopoverRef.current;
					if (!chip || typeof window === "undefined") return;
					const rect = chip.getBoundingClientRect();
					const margin = 12;
					const gap = 6;
					const fallbackWidth = panelStyle === "tonal" ? 268 : panelStyle === "segmented" ? 248 : 256;
					const popRect = popover?.getBoundingClientRect();
					const width = popRect && popRect.width > 0 ? popRect.width : Math.min(fallbackWidth, Math.max(0, window.innerWidth - 24));
					const left = Math.round(Math.max(margin, Math.min(window.innerWidth - width - margin, rect.right - width)));
					const below = window.innerHeight - rect.bottom - gap - margin;
					const above = rect.top - gap - margin;
					const popHeight = popRect?.height ?? 0;
					const flip = popHeight > 0 ? popHeight > below && above > below : below < 160 && above > below;
					const maxHeight = Math.max(0, Math.min(Math.round(window.innerHeight * .6), Math.round(flip ? above : below)));
					const anchor = flip ? { bottom: Math.round(Math.max(margin, window.innerHeight - rect.top + gap)) } : { top: Math.round(Math.max(margin, rect.bottom + gap)) };
					setAccountPosition((previous) => previous.left === left && previous.top === anchor.top && previous.bottom === anchor.bottom && previous.maxHeight === maxHeight ? previous : {
						left,
						...anchor,
						maxHeight
					});
				};
				placeAccountPopover();
				const observer = typeof ResizeObserver === "function" ? new ResizeObserver(placeAccountPopover) : void 0;
				if (accountChipRef.current) observer?.observe(accountChipRef.current);
				if (accountPopoverRef.current) observer?.observe(accountPopoverRef.current);
				window.addEventListener("resize", placeAccountPopover);
				const onScroll = (event) => {
					if (event.target instanceof Node && accountPopoverRef.current?.contains(event.target)) return;
					placeAccountPopover();
				};
				window.addEventListener("scroll", onScroll, true);
				return () => {
					observer?.disconnect();
					window.removeEventListener("resize", placeAccountPopover);
					window.removeEventListener("scroll", onScroll, true);
				};
			}, [
				open,
				accountsView,
				panelStyle
			]);
			const switchable = canPick && selectAccount !== void 0;
			const applySwitch = (change) => {
				setSwitching(true);
				setSwitchFailed(false);
				change.then((accepted) => {
					setSwitching(false);
					setSwitchFailed(!accepted);
					if (accepted) setView("usage");
				}, () => {
					setSwitching(false);
					setSwitchFailed(true);
				});
			};
			const switchTo = (ref) => {
				if (ref === callingRef) {
					setView("usage");
					return;
				}
				if (selectAccount) applySwitch(selectAccount(ref));
			};
			const exhausted = single && usage && !stale && !failure && [
				usage.rolling,
				usage.weekly,
				usage.monthly
			].some((row) => (row.status === "rate-limited" || row.percent >= 100) && Date.parse(row.resetsAt) > Date.now());
			const staleUpdated = stale && !failure && current ? ` · ${t("usageLastUpdated")} ${formatDateTime(current.updatedAt, getLocale?.(), {
				hour: "2-digit",
				minute: "2-digit"
			})}` : "";
			const monthlyUsed = usage ? usedPercent(usage.monthly) : 0;
			const monthlyAlert = Boolean(usage && monthlyUsed > 50);
			const monthlyBorderActive = Boolean(usage && pillBorderMode !== "off" && (pillBorderMode === "always" || monthlyUsed > 50));
			const monthlyStrokeDrawn = Boolean(monthlyBorderActive && (pillBorder || monthlyUsed > 0));
			const showMonthlyLabel = monthlyAlert || monthlyBorderActive && monthlyUsed > 0;
			const label = usage ? `${t("usageRollingShort")} ${usage.rolling.percent}% · ${t("usageWeekShort")} ${usage.weekly.percent}%${showMonthlyLabel ? ` · ${t("usageMonthShort")} ${Math.round(monthlyUsed)}%` : ""}${failure || stale ? ` · ${t("usageStaleShort")}` : ""}${staleUpdated}${notice ? ` · ${t("usageFallbackShort")}` : ""}${accounts.length > 0 ? ` · ${accountName}` : ""}` : `${failure ? t("usageUnavailable") : "…"}${notice ? ` · ${t("usageFallbackShort")}` : ""}${accounts.length > 0 ? ` · ${accountName}` : ""}`;
			const showPillAccount = accounts.length > 1;
			const unavailableSegments = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: UsagePill_module_css_default.pillStatus,
					"data-warning": failure || stale || notice ? "" : void 0,
					"data-level": failure ? "limited" : void 0,
					"aria-hidden": "true"
				}),
				!callingRef ? t("singleChoose") : failure ? t("usageUnavailable") : "…",
				notice ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: UsagePill_module_css_default.fallback,
					children: [" · ", t("usageFallbackShort")]
				}) : null,
				showPillAccount && callingRef ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: UsagePill_module_css_default.accountSep,
					children: " · "
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: UsagePill_module_css_default.account,
					children: accountName
				})] }) : null
			] });
			const accountPopover = open && accountsView && typeof document !== "undefined" ? (0, react_dom.createPortal)(/* @__PURE__ */ (0, react_jsx_runtime.jsx)(UsageAccountList, {
				single,
				accounts,
				activeRef: callingRef,
				usageStore,
				switching,
				switchFailed,
				switchTo,
				t,
				usage,
				variant: "popover",
				panelStyle,
				listId: accountListId,
				popoverRef: accountPopoverRef,
				popoverStyle: {
					...themeStyle(tokens),
					...accountPosition
				},
				onBack: () => {
					setView("usage");
				}
			}), document.body) : null;
			const panel = open && typeof document !== "undefined" ? (0, react_dom.createPortal)(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: UsagePill_module_css_default.panel,
				id: panelId,
				ref: panelRef,
				role: "dialog",
				"data-panel-style": panelStyle,
				style: {
					...themeStyle(tokens),
					...position
				},
				"aria-label": t("usageTitle"),
				"aria-busy": refreshing,
				tabIndex: -1,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: UsagePill_module_css_default.material,
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: UsagePill_module_css_default.body,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: UsagePill_module_css_default.panelHead,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("usageTitle") }), accounts.length ? switchable ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								ref: accountChipRef,
								type: "button",
								className: UsagePill_module_css_default.accChip,
								"aria-haspopup": "listbox",
								"aria-expanded": accountsView,
								"aria-controls": accountsView ? accountListId : void 0,
								disabled: switching,
								"aria-label": `${t("accountSwitchAction")} · ${accountName} · ${t(single ? "modeSingle" : "accountSessionMain")}`,
								onClick: () => {
									setView((currentView) => currentView === "accounts" ? "usage" : "accounts");
								},
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.dot,
										"data-level": statusTone === "normal" ? void 0 : statusTone
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.accChipName,
										children: accountName
									}),
									accounts.length > 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.tag,
										children: t(single ? "modeSingle" : "accountSessionMain")
									}) : null,
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronDown$4, {})
								]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: UsagePill_module_css_default.accChip,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.dot,
										"data-level": statusTone === "normal" ? void 0 : statusTone
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.accChipName,
										children: accountName
									}),
									accounts.length > 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: UsagePill_module_css_default.tag,
										children: t(single ? "modeSingle" : "accountSessionMain")
									}) : null
								]
							}) : null]
						}),
						switchFailed && !accountsView ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: UsagePill_module_css_default.warning,
							role: "alert",
							children: t("accountSwitchFailed")
						}) : null,
						single && !callingRef ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: UsagePill_module_css_default.warning,
							role: "status",
							children: t("singleMissing")
						}) : null,
						exhausted ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: UsagePill_module_css_default.warning,
							role: "status",
							children: t("singleExhausted")
						}) : null,
						single && (exhausted || !callingRef) && (switchable || enableSmartRouting) ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: UsagePill_module_css_default.modeActions,
							children: [switchable ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: switching,
								onClick: () => setView("accounts"),
								children: t("accountSwitchTitle")
							}) : null, enableSmartRouting ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: switching,
								onClick: () => applySwitch(enableSmartRouting()),
								children: t("enableSmartRouting")
							}) : null]
						}) : null,
						notice ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: UsagePill_module_css_default.warning,
							role: "status",
							children: [
								t(notice.reason === "quota" ? "accountFallbackQuota" : notice.reason === "rate-limit" ? "accountFallbackRateLimit" : "accountFallbackCredential"),
								" ",
								accounts.find((account) => account.apiKeyEnv === notice.toRef)?.name || t("accountDefault"),
								" · ",
								panelClock(notice.at, getLocale?.())
							]
						}) : null,
						failure ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: UsagePill_module_css_default.warning,
							role: "alert",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("usageRefreshFailed") }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: failure.message ?? t("usageUnavailable") }),
								usage ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("usageStaleHint") }) : null
							]
						}) : null,
						failure ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: UsagePill_module_css_default.retry,
							disabled: refreshing,
							onClick: refresh,
							children: t(refreshing ? "usageRefreshing" : "usageRetry")
						}) : null,
						usage ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UsageDetails, {
							usage,
							t,
							getLocale,
							panelStyle
						}) : failure || !callingRef ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: UsagePill_module_css_default.hint,
							children: t("usageLoading")
						}),
						readAnalytics || current ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: UsagePill_module_css_default.actions,
							children: [
								readAnalytics ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: UsagePill_module_css_default.hist,
									"aria-haspopup": "dialog",
									onClick: () => {
										setOpen(false);
										onAnalyticsOpenChange(true);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChartIcon, {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("analyticsOpen") })]
								}) : null,
								current ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: UsagePill_module_css_default.updated,
									title: `${t("usageLastUpdated")} ${panelDateTime(current.updatedAt, getLocale?.())}`,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: UsagePill_module_css_default.srOnly,
										children: [t("usageLastUpdated"), " "]
									}), panelClock(current.updatedAt, getLocale?.())]
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: UsagePill_module_css_default.updated }),
								current && !failure && panelStyle === "precision" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: UsagePill_module_css_default.actionsSep,
									"aria-hidden": "true"
								}) : null,
								current && !failure ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: UsagePill_module_css_default.refresh,
									disabled: refreshing,
									onClick: refresh,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(RefreshIcon$1, {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(refreshing ? "usageRefreshing" : "usageRefresh") })]
								}) : null
							]
						}) : null
					]
				})]
			}), document.body) : null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: UsagePill_module_css_default.root,
				ref: root,
				style: themeStyle(tokens),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						ref: triggerRef,
						className: [UsagePill_module_css_default.trigger, !pillBorder ? UsagePill_module_css_default.borderless : void 0].filter(Boolean).join(" "),
						"data-pill-style": pillStyle,
						"data-pill-border": String(pillBorder),
						"data-monthly-border": monthlyBorderActive ? "" : void 0,
						"data-monthly-stroke": monthlyStrokeDrawn ? "" : void 0,
						"aria-expanded": open,
						"aria-controls": panelId,
						"aria-haspopup": "dialog",
						"data-fallback": notice ? "" : void 0,
						"data-stale": failure || stale ? "" : void 0,
						"aria-label": `${t("usageTitle")}: ${label}`,
						title: label,
						onClick: () => {
							if (open) {
								setOpen(false);
								focusTrigger();
							} else {
								setView("usage");
								setOpen(true);
							}
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: UsagePill_module_css_default.compactIcon,
							"aria-hidden": "true",
							"data-level": failure ? "limited" : worstTone(usage?.rolling, usage?.weekly, usage?.monthly),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GoRowIcon, { size: 16 })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: UsagePill_module_css_default.fullReading,
							children: usage ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UsageTriggerContent, {
								style: pillStyle,
								rolling: usage.rolling,
								weekly: usage.weekly,
								monthly: usage.monthly,
								rollingShort: t("usageRollingShort"),
								weekShort: t("usageWeekShort"),
								accountName: showPillAccount ? accountName : void 0,
								stale: Boolean(failure || stale),
								staleLabel: t("usageStaleShort"),
								fallback: Boolean(notice),
								fallbackLabel: t("usageFallbackShort")
							}) : unavailableSegments
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MonthlyBorder, {
						monthly: usage?.monthly,
						active: monthlyBorderActive,
						track: pillBorder,
						measureKey: `${pillStyle}:${String(pillBorder)}:${appearanceTheme}`
					}),
					panel,
					accountPopover
				]
			});
		}
		// src/client/usage/ConversationUsage.tsx
		function createConversationUsage(sessions, settings) {
			const activeConversation = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)(void 0, { flush: "sync" });
			const mountedComposers = /* @__PURE__ */ new Map();
			const publishConversation = () => activeConversation.set([...mountedComposers.values()].at(-1));
			function ConversationUsage({ sessionId, ...props }) {
				const version = (0, react.useRef)(0);
				const [snapshot, setSnapshot] = (0, react.useState)();
				const config = useSettingsSnapshot(settings);
				const follow = config.status === "ready" && config.value?.enabled !== false && (config.value?.usageDisplay !== "off" || config.value.showSidebarQuota === true || config.value.showComposerUsage !== false);
				(0, react.useLayoutEffect)(() => {
					const token = {};
					const update = (account) => {
						const next = {
							id: sessionId,
							account
						};
						mountedComposers.set(token, next);
						setSnapshot(next);
						publishConversation();
					};
					update();
					const stop = follow ? sessions.follow(sessionId, update) : void 0;
					return () => {
						version.current++;
						stop?.();
						mountedComposers.delete(token);
						publishConversation();
					};
				}, [sessionId, follow]);
				const single = accountModeOf(config.value ?? {}) === "single";
				const writable = config.writable && config.status === "ready";
				const select = async (ref) => {
					const current = settings.getSnapshot();
					const cfg = current.value ?? {};
					if (single !== (accountModeOf(cfg) === "single") || single && !current.writable) return false;
					if (!(single ? visibleAccounts(cfg) : enabledAccounts(cfg)).some((account) => account.apiKeyEnv === ref)) return false;
					const request = ++version.current;
					try {
						return await (single ? sessions.changeGlobal({
							kind: "select-single-account",
							ref
						}) : sessions.select(sessionId, ref)) && request === version.current;
					} catch {
						return false;
					}
				};
				const account = snapshot?.id === sessionId ? snapshot.account : void 0;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UsagePill, {
					...props,
					sessionId,
					sessionAccount: account,
					selectAccount: !single || writable ? select : void 0,
					enableSmartRouting: single && writable ? () => sessions.changeGlobal({
						kind: "set-account-mode",
						mode: "smart"
					}) : void 0
				});
			}
			return {
				activeConversation,
				ConversationUsage
			};
		}
		// src/client/models/model-catalog-store.ts
		const DEFAULT_CACHE_TTL_MS = 3e5;
		const FAILURE_COOLDOWN_MS = 15e3;
		function endpointKeyOf(value) {
			return JSON.stringify([value?.baseURL ?? "", value?.proxyURL ?? ""]);
		}
		function project(catalog) {
			const { models, stale, error, updatedAt, warning } = catalog;
			if (stale && !models.length) return {
				status: "failed",
				...error ? { message: error } : {},
				updatedAt
			};
			return {
				status: "ready",
				count: models.length,
				preview: models.map((model) => model.name ?? model.id),
				entries: models,
				stale,
				updatedAt,
				warning,
				...error ? { message: error } : {}
			};
		}
		function createSharedModelCatalog(readModels, endpointKey) {
			const store = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)({ status: "idle" });
			let endpoint = endpointKey();
			let generation = 0;
			let fetchedAt;
			let failedAt;
			let inflight;
			let disposed = false;
			const syncEndpoint = () => {
				const next = endpointKey();
				if (next === endpoint || disposed) return;
				endpoint = next;
				generation++;
				fetchedAt = failedAt = inflight = void 0;
				store.set({ status: "idle" });
			};
			const refresh = () => {
				syncEndpoint();
				if (disposed) return Promise.resolve();
				if (inflight) return inflight;
				const previous = store.getSnapshot();
				const key = endpoint;
				const token = generation;
				const current = () => {
					syncEndpoint();
					return !disposed && token === generation && key === endpoint;
				};
				const request = readModels().then((catalog) => {
					if (!current()) return;
					const state = project(catalog);
					if (state.status === "failed") failedAt = Date.now();
					else {
						fetchedAt = Date.now();
						failedAt = void 0;
					}
					store.set(state);
				}, (error) => {
					if (!current()) return;
					failedAt = Date.now();
					const message = error instanceof Error ? error.message : String(error?.message ?? error);
					store.set(previous.status === "ready" ? {
						...previous,
						refreshing: false,
						stale: true,
						message,
						warning: void 0
					} : {
						status: "failed",
						message
					});
				}).finally(() => {
					if (inflight === request) inflight = void 0;
				});
				inflight = request;
				store.set(previous.status === "ready" ? {
					...previous,
					refreshing: true
				} : { status: "loading" });
				return request;
			};
			const ensureLoaded = (ttlMs = DEFAULT_CACHE_TTL_MS) => {
				syncEndpoint();
				if (inflight) return inflight;
				const now = Date.now();
				if (failedAt !== void 0 && now - failedAt < FAILURE_COOLDOWN_MS) return Promise.resolve();
				if (failedAt === void 0 && fetchedAt !== void 0 && now - fetchedAt < ttlMs) return Promise.resolve();
				return refresh();
			};
			return {
				getSnapshot: store.getSnapshot,
				subscribe: store.subscribe,
				refresh,
				ensureLoaded,
				syncEndpoint,
				dispose: () => {
					disposed = true;
					inflight = void 0;
				}
			};
		}
		// src/client/usage/usage-store.ts
		function usageFailure(error) {
			if (error && typeof error === "object" && "code" in error && error.code === "opencode-go/usage-unavailable") {
				const details = "details" in error && error.details && typeof error.details === "object" ? error.details : {};
				let lastSwitch;
				try {
					if (details.lastSwitch) lastSwitch = parseAccountSwitch(details.lastSwitch);
				} catch {}
				const message = "message" in error && typeof error.message === "string" ? error.message : void 0;
				return {
					...message ? { message: message.length > 512 ? message.slice(0, 512) + "…" : message } : {},
					retainPrevious: details.retryable === true && details.retainPrevious === true,
					...typeof details.source === "string" ? { source: details.source } : {},
					...lastSwitch ? { lastSwitch } : {}
				};
			}
			return { retainPrevious: false };
		}
		const ACTIVE_KEY = Symbol("active");
		const IDLE = { refreshing: false };
		const TIMED_OUT = Symbol("quota timed out");
		const invalidated = () => new DOMException("Usage invalidated", "AbortError");
		function identity(settings = {}) {
			return {
				endpoint: endpointKeyOf(settings),
				active: previewRefOf(settings),
				ids: new Map(settings.accounts?.map((account) => [account.apiKeyEnv, account.id]))
			};
		}
		function createSharedUsageStore(readers, ttlMs = 1e4) {
			const snapshots = /* @__PURE__ */ new Map();
			const inflight = /* @__PURE__ */ new Map();
			const listeners = /* @__PURE__ */ new Set();
			let context = identity(readers.settings?.());
			let revision = 0;
			let disposed = false;
			const publish = () => (0, _deepseek_ai_dsh_client_store.notifySubscribers)(listeners, "OpenCode Go usage");
			const clear = (keys) => {
				for (const key of keys) {
					inflight.get(key)?.cancel();
					inflight.delete(key);
					snapshots.delete(key);
				}
				revision++;
				publish();
			};
			const invalidate = (ref) => {
				if (ref === void 0) clear(snapshots.keys());
				else clear([ref, ACTIVE_KEY]);
			};
			const syncSettings = () => {
				if (!readers.settings || disposed) return;
				const previous = context;
				context = identity(readers.settings());
				if (previous.endpoint !== context.endpoint) {
					invalidate();
					return;
				}
				const retired = /* @__PURE__ */ new Set();
				if (previous.active !== context.active) retired.add(ACTIVE_KEY);
				for (const ref of /* @__PURE__ */ new Set([...previous.ids.keys(), ...context.ids.keys()])) {
					if (previous.ids.get(ref) === context.ids.get(ref)) continue;
					retired.add(ref);
					if (ref === context.active) retired.add(ACTIVE_KEY);
				}
				if (retired.size) clear(retired);
			};
			const fetchKey = (key, force = false) => {
				if (disposed) return Promise.reject(invalidated());
				syncSettings();
				const previous = snapshots.get(key) ?? IDLE;
				const pending = inflight.get(key);
				if (!force) {
					if (pending) return pending.promise;
					if (previous.reading && !previous.failure && !previous.stale && Date.now() - previous.reading.updatedAt < ttlMs) return Promise.resolve(previous.reading.usage);
				}
				pending?.cancel();
				const endpoint = context.endpoint;
				const stop = Promise.withResolvers();
				const timer = setTimeout(() => stop.reject(TIMED_OUT), 3e4);
				const assertCurrent = () => {
					syncSettings();
					if (disposed || context.endpoint !== endpoint || inflight.get(key) !== request) throw invalidated();
				};
				const read = async () => key === ACTIVE_KEY ? readers.readActive() : readers.readAccount(key);
				const promise = Promise.race([read(), stop.promise]).then((usage) => {
					assertCurrent();
					snapshots.set(key, {
						reading: {
							usage,
							updatedAt: Date.now()
						},
						refreshing: false
					});
					return usage;
				}, (error) => {
					assertCurrent();
					if (error === TIMED_OUT) {
						snapshots.set(key, {
							...previous,
							stale: true,
							refreshing: false
						});
						throw new DOMException("Quota request timed out", "TimeoutError");
					}
					const failure = usageFailure(error);
					const source = previous.reading?.usage.source;
					const retain = failure.retainPrevious && source && source === failure.source;
					snapshots.set(key, {
						refreshing: false,
						failure,
						...retain ? { reading: previous.reading } : {}
					});
					throw error;
				}).finally(() => {
					clearTimeout(timer);
					if (inflight.get(key) === request) {
						inflight.delete(key);
						publish();
					}
				});
				const request = {
					promise,
					cancel: () => {
						clearTimeout(timer);
						stop.reject(invalidated());
					}
				};
				inflight.set(key, request);
				snapshots.set(key, {
					...previous,
					refreshing: true
				});
				publish();
				return promise;
			};
			return {
				readActive: (force) => fetchKey(ACTIVE_KEY, force),
				readAccount: (ref, force) => fetchKey(ref, force),
				getSnapshot: (ref) => snapshots.get(ref ?? ACTIVE_KEY) ?? IDLE,
				getRevision: () => revision,
				subscribe: (listener) => {
					listeners.add(listener);
					return () => {
						listeners.delete(listener);
					};
				},
				syncSettings,
				invalidate,
				dispose: () => {
					disposed = true;
					listeners.clear();
					invalidate();
				}
			};
		}
		// src/client/remotes.ts
		function unwrap(result) {
			if (!result.ok) throw result.error;
			return result.value;
		}
		function createGoRemotes(ctx, mounted, settings) {
			let live = true;
			ctx.effect(() => () => {
				live = false;
			});
			const ready = async () => {
				await mounted;
				if (!live) throw new DOMException("OpenCode Go disconnected", "AbortError");
			};
			const execute = async (command) => {
				await mounted;
				if (!live) return "unknown";
				const result = await ctx.remote.opencodeGoAccounts.execute(command);
				return result.ok ? result.value : "unknown";
			};
			const readPool = async () => {
				await ready();
				return ctx.remote.opencodeGoAccounts.readPool();
			};
			const readModels = async () => {
				await ready();
				return unwrap(await ctx.remote.opencodeGoModels.read());
			};
			const probeConnection = async (input) => {
				await ready();
				return unwrap(await ctx.remote.opencodeGoModels.probe(input));
			};
			const usage = createSharedUsageStore({
				settings,
				readActive: async () => {
					await ready();
					return unwrap(await ctx.remote.opencodeGoUsage.read());
				},
				readAccount: async (ref) => {
					await ready();
					return unwrap(await ctx.remote.opencodeGoUsage.readAccount(ref));
				}
			});
			const analyticsReady = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)(false);
			let analytics;
			ctx.inject(["remote.opencodeGoAnalytics"], (child) => {
				analytics = child.remote.opencodeGoAnalytics;
				analyticsReady.set(true);
				child.effect(() => () => {
					analytics = void 0;
					analyticsReady.set(false);
				});
			});
			const analyticsService = () => {
				if (!analytics) throw Object.assign(/* @__PURE__ */ new Error("OpenCode Go analytics is unavailable in this session"), {
					code: "opencode-go/analytics-unavailable",
					details: {
						reason: "unavailable",
						retryable: false
					}
				});
				return analytics;
			};
			const readers = {
				analyticsReady,
				usageStore: usage,
				readAnalytics: async (query, signal) => {
					await ready();
					const report = unwrap(await analyticsService().read(query, signal));
					if (report.accountRef !== query.accountRef || report.period !== query.range) throw new Error("Analytics identity mismatch");
					return report;
				}
			};
			const describeCredentials = (refs) => ctx.remote.credentials.describe(refs);
			return {
				readers,
				usage,
				catalog: createSharedModelCatalog(readModels, () => endpointKeyOf(settings())),
				probeConnection,
				describeCredentials,
				readPool,
				execute,
				sessions: createSessionRemote(ctx, mounted)
			};
		}
		function createUsageWatcher(ctx, mounted) {
			return (id, changed, unavailable) => {
				let closed = false;
				let stream;
				const consume = async () => {
					await mounted;
					if (closed) return;
					stream = ctx.remote.$stream({
						name: "OpenCode Go usage",
						open: (signal) => ctx.remote.opencodeGoSessionUsage.changes(id, signal),
						ended: () => /* @__PURE__ */ new Error("OpenCode Go usage stream ended"),
						carrierFailed: () => {
							if (!closed) unavailable();
						}
					});
					for await (const frame of stream) {
						if (closed || frame.signal.aborted) continue;
						if (frame.value !== id) throw new Error("Session identity mismatch");
						frame.accept();
						changed();
					}
				};
				consume().catch(() => {
					if (!closed) unavailable();
				});
				return () => {
					closed = true;
					stream?.dispose();
				};
			};
		}
		function createSessionRemote(ctx, mounted) {
			function follow(sessionId, receive) {
				let closed = false;
				let stream;
				const consume = async () => {
					await mounted;
					if (closed) return;
					stream = ctx.remote.$stream({
						name: "OpenCode Go session",
						open: (signal) => ctx.remote.opencodeGoAccounts.followSession(sessionId, signal),
						ended: () => /* @__PURE__ */ new Error("OpenCode Go session stream ended"),
						carrierFailed: () => {
							if (!closed) receive();
						}
					});
					for await (const frame of stream) {
						if (closed || frame.signal.aborted) continue;
						const snapshot = sessionAccountCodec.decode(frame.value);
						frame.accept();
						receive(snapshot);
					}
				};
				consume().catch(() => {
					if (!closed) receive();
				});
				return () => {
					closed = true;
					stream?.dispose();
				};
			}
			async function select(sessionId, ref) {
				await mounted;
				const result = await ctx.remote.opencodeGoAccounts.selectSession(sessionId, ref);
				return result.ok && result.value.ref === ref;
			}
			async function changeGlobal(command) {
				await mounted;
				const result = await ctx.remote.opencodeGoAccounts.execute(command);
				return result.ok && result.value === "applied";
			}
			return {
				follow,
				select,
				changeGlobal
			};
		}
		// src/client/settings/Section.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/settings/Section.module.css", ".IT-rVq_keyInputWrap{align-items:center;display:flex;position:relative}.IT-rVq_keyInputWrap>.IT-rVq_input{box-sizing:border-box;width:100%;padding-right:34px}.IT-rVq_page{box-sizing:border-box;border-radius:var(--go-radius-popover);background:var(--go-bg);min-width:0;height:100%;min-height:0;color:var(--go-text);font-family:var(--go-font);font-size:var(--go-fs-sm);-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto;flex-direction:column;padding:22px 24px 0;line-height:1.6;display:flex;container-type:inline-size}.IT-rVq_page button,.IT-rVq_page input,.IT-rVq_page select{font-family:var(--go-font)}.IT-rVq_pageBody{overscroll-behavior:contain;scrollbar-gutter:stable;--scrollbar-thumb:var(--go-border-strong);--scrollbar-track:transparent;scrollbar-width:auto;scrollbar-color:var(--scrollbar-thumb) var(--scrollbar-track);flex-direction:column;flex:auto;min-height:0;padding:0 4px 16px 0;scroll-padding-block:6px;display:flex;overflow-y:auto}.IT-rVq_pageBody:hover{--scrollbar-thumb:var(--go-muted)}@supports not (scrollbar-color:auto){.IT-rVq_pageBody::-webkit-scrollbar{width:12px;height:12px}.IT-rVq_pageBody::-webkit-scrollbar-track{background:var(--scrollbar-track)}.IT-rVq_pageBody::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);background-clip:content-box;border:3px solid #0000;border-radius:999px}}.IT-rVq_head{align-items:center;gap:8px;display:flex}.IT-rVq_trailing{flex:none;align-items:center;gap:8px;display:inline-flex}.IT-rVq_reset{font:inherit;font-size:var(--go-fs-xs);color:var(--go-muted);cursor:pointer;background:0 0;border:none;padding:0;line-height:1.5}.IT-rVq_reset:hover:not(:disabled){color:var(--go-text)}.IT-rVq_reset:disabled{color:var(--go-muted);cursor:default}.IT-rVq_reset:focus-visible,.IT-rVq_cardTrigger:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:3px}.IT-rVq_input{border:1px solid var(--go-border-strong);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);height:36px;font:inherit;font-size:var(--go-fs-sm);color:var(--go-text);padding:0 12px;line-height:1.5}.IT-rVq_input:focus-visible{border-color:var(--go-accent);box-shadow:0 0 0 3px var(--go-accent-soft);outline:none}.IT-rVq_inputInvalid:focus-visible{border-color:var(--go-danger);box-shadow:0 0 0 3px color-mix(in srgb, var(--go-danger) 28%, transparent)}.IT-rVq_input:disabled{color:var(--go-muted);cursor:default}.IT-rVq_inputInvalid{border-color:var(--go-danger);}.IT-rVq_hint{font-size:var(--go-fs-xs);color:var(--go-muted);margin:0;line-height:1.5}.IT-rVq_rows{flex-direction:column;display:flex}.IT-rVq_rowHeading{min-width:0}.IT-rVq_rowHeading .IT-rVq_rowLabel{min-height:0}.IT-rVq_rowLabel{align-items:center;gap:7px;min-width:0;min-height:36px;display:flex}.IT-rVq_rowTitle{overflow-wrap:anywhere;-webkit-line-clamp:2;min-width:0;font-size:var(--go-fs-sm);color:var(--go-text);-webkit-box-orient:vertical;line-height:1.5;display:-webkit-box;overflow:hidden}.IT-rVq_rowControl{align-items:center;min-width:0;display:flex}.IT-rVq_rowControl>.IT-rVq_input{box-sizing:border-box;width:100%}.IT-rVq_rowInvalid{font-size:var(--go-fs-xs);color:var(--go-danger);grid-column:1/-1;margin:0;line-height:1.5}.IT-rVq_groupHead{font-size:var(--go-fs-xs);letter-spacing:.02em;color:color-mix(in srgb, var(--go-text) 75%, var(--go-muted));align-items:center;gap:8px;margin:14px 0 0;font-weight:600;line-height:1.5;display:flex}.IT-rVq_groupHead:first-child{margin-top:4px}.IT-rVq_groupHead:after{content:\"\";background:var(--go-border-subtle);flex:1;height:1px}.IT-rVq_overviewToggle{justify-content:space-between;align-items:center;gap:16px;display:flex}.IT-rVq_overviewToggle .IT-rVq_cardTitle{line-height:1.35}.IT-rVq_overviewToggle+.IT-rVq_failedNote{margin-top:8px}.IT-rVq_settingCopy{flex:1;min-width:0}.IT-rVq_settingCopy .IT-rVq_rowLabel{min-height:0}.IT-rVq_settingDesc{font-size:var(--go-fs-xs);color:var(--go-muted);margin:4px 0 0;line-height:1.55}.IT-rVq_info{width:16px;height:16px;font:inherit;font-size:var(--go-fs-xs);color:var(--go-muted);cursor:help;background:0 0;border:0;flex:none;justify-content:center;align-items:center;padding:0;line-height:1;display:inline-flex}.IT-rVq_info:hover,.IT-rVq_info:focus-visible{color:var(--go-text)}.IT-rVq_info:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px;border-radius:var(--go-radius-small)}.IT-rVq_info svg{width:13px;height:13px}.IT-rVq_cardTitle .IT-rVq_info{vertical-align:middle;margin-left:6px}.IT-rVq_pageTop{flex-direction:column;gap:6px;padding:0 0 16px;display:flex}.IT-rVq_title{font-family:var(--go-display-font);font-size:var(--go-fs-2xl);font-weight:var(--go-display-weight);letter-spacing:var(--go-display-tracking);color:var(--go-text);margin:0;line-height:1.25}.IT-rVq_intro{font-size:var(--go-fs-sm);color:var(--go-muted);margin:0;line-height:1.5}.IT-rVq_pageTabs{z-index:3;border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);box-shadow:0 -2px 0 2px var(--go-bg), 0 6px 12px -2px var(--go-bg);gap:2px;margin:0 0 14px;padding:3px;display:flex;position:sticky;top:0}.IT-rVq_pageTab{border-radius:calc(var(--go-radius-control) - 3px);min-width:0;color:var(--go-muted);font:inherit;font-size:var(--go-fs-xs);white-space:nowrap;cursor:pointer;background:0 0;border:1px solid #0000;flex:1;justify-content:center;align-items:center;gap:6px;padding:6px 10px;line-height:1.4;transition:color .12s,background .12s;display:inline-flex}.IT-rVq_pageTab[aria-selected=true]{background:var(--go-surface-elevated);border-color:var(--go-border-subtle);color:var(--go-text);box-shadow:var(--go-tile-shadow);font-weight:600}.IT-rVq_pageTab:hover:not([aria-selected=true]){color:var(--go-text)}.IT-rVq_pageTab:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.IT-rVq_tabMark{background:var(--go-accent);border-radius:50%;width:5px;height:5px}.IT-rVq_tabMark[data-tone=issue]{background:var(--go-warning)}.IT-rVq_tabPanel{flex-direction:column;flex:1 0 auto;min-height:0;display:flex}.IT-rVq_tabPanel .IT-rVq_card,.IT-rVq_tabPanel .IT-rVq_cardModels{border-top:0;padding-top:0}.IT-rVq_tabPanel .IT-rVq_card+.IT-rVq_card,.IT-rVq_tabPanel .IT-rVq_card+.IT-rVq_cardModels,.IT-rVq_tabPanel .IT-rVq_cardModels+.IT-rVq_card{margin-top:18px}.IT-rVq_tabPanel>.IT-rVq_card>.IT-rVq_cardBody,.IT-rVq_tabPanel>.IT-rVq_cardModels>.IT-rVq_cardBody{padding-top:0}.IT-rVq_tabPanel .IT-rVq_overviewRows>.IT-rVq_card:first-child{padding-top:10px}.IT-rVq_tabPanel .IT-rVq_overviewRows>.IT-rVq_card,.IT-rVq_tabPanel .IT-rVq_overviewRows>.IT-rVq_card+.IT-rVq_card{border-top:0;margin-top:0;padding:0 0 14px}.IT-rVq_tabPanel .IT-rVq_overviewRows>.IT-rVq_card+.IT-rVq_card{border-top:1px solid var(--go-border);padding-top:14px}.IT-rVq_card,.IT-rVq_cardModels{border:0;border-top:1px solid var(--go-border);border-radius:var(--go-radius-card);background:0 0;padding:16px 0}.IT-rVq_card{flex:none}.IT-rVq_cardPage{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);box-shadow:var(--go-card-shadow);flex:none;padding:16px 18px}.IT-rVq_cardPage>.IT-rVq_cardBody{padding-top:0}.IT-rVq_card+.IT-rVq_card,.IT-rVq_card+.IT-rVq_cardModels,.IT-rVq_cardModels+.IT-rVq_card{margin-top:2px}.IT-rVq_cardModels{flex-direction:column;flex:1 0 auto;display:flex}.IT-rVq_cardHead{align-items:center;gap:8px;min-height:24px;padding:0;display:flex}.IT-rVq_accountsHead{align-items:flex-start;gap:12px}.IT-rVq_accountsHead>.IT-rVq_trailing{min-height:28px}.IT-rVq_cardTitle{min-width:0;font-family:var(--go-display-font);font-size:var(--go-fs-md);font-weight:var(--go-display-weight);color:var(--go-text);flex:1;margin:0;line-height:1.5}.IT-rVq_cardBody{flex-direction:column;gap:10px;padding:14px 0 0;display:flex}.IT-rVq_cardActions{justify-content:flex-end;align-items:center;gap:8px;display:flex}.IT-rVq_cardBody>.IT-rVq_input{box-sizing:border-box;width:100%}.IT-rVq_cardModels>.IT-rVq_cardBody{flex:1 0 auto}.IT-rVq_cardTrigger{min-width:0;min-height:28px;font:inherit;text-align:left;color:inherit;cursor:pointer;background:0 0;border:none;flex-direction:column;flex:200px;align-items:flex-start;gap:3px;margin:0;padding:0;display:flex}.IT-rVq_cardTriggerRow{flex-wrap:wrap;align-items:center;gap:8px;min-width:0;max-width:100%;min-height:28px;display:flex}.IT-rVq_cardTriggerRow>.IT-rVq_cardTitle{flex:0 auto;line-height:1.3}.IT-rVq_foldBadge{height:20px;font-size:var(--go-fs-xs);white-space:nowrap;color:var(--go-muted);background:0 0;border:0;border-radius:0;flex:none;align-items:center;gap:6px;padding:0;font-weight:400;line-height:1;transition:color .12s;display:inline-flex}.IT-rVq_foldDot{background:var(--go-muted);border-radius:999px;flex:none;width:5px;height:5px}.IT-rVq_foldBadge[data-tone=success] .IT-rVq_foldDot{background:var(--go-success)}.IT-rVq_foldBadge[data-tone=warning] .IT-rVq_foldDot{background:var(--go-warning)}.IT-rVq_foldBadge[data-tone=warning]{color:var(--go-text)}.IT-rVq_foldBadge>svg{width:11px;height:11px;color:var(--go-muted);flex:none}.IT-rVq_cardTrigger:hover .IT-rVq_cardTitle{color:var(--go-accent)}.IT-rVq_cardTrigger:hover .IT-rVq_foldBadge,.IT-rVq_cardTrigger[aria-expanded=true] .IT-rVq_foldBadge{color:var(--go-text)}.IT-rVq_cardHead>.IT-rVq_cardTrigger{padding:0}.IT-rVq_visuallyHidden{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.IT-rVq_actions{border-top:1px solid var(--go-border);flex-wrap:wrap;flex:none;align-items:center;gap:8px;min-height:36px;padding:16px 0;display:flex}.IT-rVq_starLink{max-width:100%;font-size:var(--go-fs-xs);color:var(--go-muted);border-radius:var(--go-radius-small);align-items:center;gap:7px;margin-left:auto;padding:6px 0;line-height:1.5;text-decoration:none;display:inline-flex}.IT-rVq_starLink svg{flex:none}.IT-rVq_starLink:hover{color:var(--go-accent)}.IT-rVq_starLink:hover span{text-underline-offset:3px;text-decoration:underline}.IT-rVq_starLink:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:3px}.IT-rVq_failedNote{font-size:var(--go-fs-xs);color:var(--go-danger);margin:0;line-height:1.5}@container (width<=620px){.IT-rVq_cardHead{flex-wrap:wrap}.IT-rVq_cardHead>.IT-rVq_cardTrigger{flex:180px;min-width:0}.IT-rVq_cardHead>.IT-rVq_trailing{margin-left:auto}}@media (width<=520px){.IT-rVq_page{padding:18px 14px 0}.IT-rVq_title{font-size:var(--go-fs-xl)}.IT-rVq_intro{font-size:var(--go-fs-xs)}}");
		var Section_module_css_default = {
			"accountsHead": "IT-rVq_accountsHead",
			"actions": "IT-rVq_actions",
			"card": "IT-rVq_card",
			"cardActions": "IT-rVq_cardActions",
			"cardBody": "IT-rVq_cardBody",
			"cardHead": "IT-rVq_cardHead",
			"cardModels": "IT-rVq_cardModels",
			"cardPage": "IT-rVq_cardPage",
			"cardTitle": "IT-rVq_cardTitle",
			"cardTrigger": "IT-rVq_cardTrigger",
			"cardTriggerRow": "IT-rVq_cardTriggerRow",
			"failedNote": "IT-rVq_failedNote",
			"foldBadge": "IT-rVq_foldBadge",
			"foldDot": "IT-rVq_foldDot",
			"groupHead": "IT-rVq_groupHead",
			"head": "IT-rVq_head",
			"hint": "IT-rVq_hint",
			"info": "IT-rVq_info",
			"input": "IT-rVq_input",
			"inputInvalid": "IT-rVq_inputInvalid IT-rVq_input",
			"intro": "IT-rVq_intro",
			"keyInputWrap": "IT-rVq_keyInputWrap",
			"overviewRows": "IT-rVq_overviewRows",
			"overviewToggle": "IT-rVq_overviewToggle",
			"page": "IT-rVq_page",
			"pageBody": "IT-rVq_pageBody",
			"pageTab": "IT-rVq_pageTab",
			"pageTabs": "IT-rVq_pageTabs",
			"pageTop": "IT-rVq_pageTop",
			"reset": "IT-rVq_reset",
			"rowControl": "IT-rVq_rowControl",
			"rowHeading": "IT-rVq_rowHeading",
			"rowInvalid": "IT-rVq_rowInvalid",
			"rowLabel": "IT-rVq_rowLabel",
			"rowTitle": "IT-rVq_rowTitle",
			"rows": "IT-rVq_rows",
			"settingCopy": "IT-rVq_settingCopy",
			"settingDesc": "IT-rVq_settingDesc",
			"starLink": "IT-rVq_starLink",
			"tabMark": "IT-rVq_tabMark",
			"tabPanel": "IT-rVq_tabPanel",
			"title": "IT-rVq_title",
			"trailing": "IT-rVq_trailing",
			"visuallyHidden": "IT-rVq_visuallyHidden"
		};
		// node_modules/.pnpm/@deepseek-ai+dsh-timeout@0.4.0-rc.1_@deepseek-ai+cordis@4.3.0/node_modules/@deepseek-ai/dsh-timeout/lib/index.js
		/** Largest delay Node schedules without clamping it to one millisecond. */
		const MAX_TIMER_DELAY_MS = 0x7fffffff;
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
		// src/client/settings/advanced-draft.ts
		const IMMEDIATE_TEXT_FIELDS = [
			"usageDisplay",
			"usagePillStyle",
			"usagePanelStyle",
			"usagePillBorder",
			"usagePillMonthlyBorder",
			"appearanceTheme",
			"showSidebarQuota",
			"showComposerUsage",
			"sidebarQuotaStyle",
			"showModelMultiplier"
		];
		const STAGED_TEXT_FIELDS = [
			"baseURL",
			"transport",
			"proxyURL",
			"refreshMinutes",
			"streamIdleTimeoutMs",
			"requestPreparationTimeoutMs",
			"requestTimeoutMs",
			"retryMode",
			"retryMaxRetries",
			"retryMaxDelayMs",
			"retryStreamClosed"
		];
		const RETRY_UI_FIELDS = [
			"retryMode",
			"retryMaxRetries",
			"retryMaxDelayMs",
			"retryStreamClosed"
		];
		function isRetryUiField(field) {
			return RETRY_UI_FIELDS.includes(field);
		}
		const TEXT_FIELDS = [...IMMEDIATE_TEXT_FIELDS, ...STAGED_TEXT_FIELDS];
		const NUMERIC_FIELD_LIMITS = {
			...SETTING_LIMITS,
			retryMaxRetries: {
				step: 1,
				min: 0,
				max: Number.MAX_SAFE_INTEGER,
				unit: "count",
				defaultValue: 10
			},
			retryMaxDelayMs: {
				step: "any",
				min: 1,
				max: MAX_TIMER_DELAY_MS,
				unit: "ms",
				defaultValue: DEFAULT_RETRY_MAX_DELAY_MS
			}
		};
		function formatField(field, value) {
			if (field === "usageDisplay") return typeof value === "string" ? value : DEFAULT_USAGE_DISPLAY;
			if (field === "usagePillStyle") return typeof value === "string" && USAGE_PILL_STYLES.includes(value) ? value : DEFAULT_USAGE_PILL_STYLE;
			if (field === "usagePanelStyle") return USAGE_PANEL_STYLES.find((style) => style === value) ?? "precision";
			if (field === "usagePillBorder") return String(typeof value === "boolean" ? value : true);
			if (field === "usagePillMonthlyBorder") return resolveUsagePillMonthlyBorder(value);
			if (field === "showModelMultiplier") return String(typeof value === "boolean" ? value : true);
			if (field === "appearanceTheme") return typeof value === "string" ? value : DEFAULT_OPENCODE_GO_THEME;
			if (field === "showComposerUsage") return String(typeof value === "boolean" ? value : true);
			if (field === "sidebarQuotaStyle") return SIDEBAR_QUOTA_STYLES.find((style) => style === value) ?? "segmented";
			if (field === "showSidebarQuota") return String(typeof value === "boolean" ? value : false);
			if (field === "transport") return value === "http" || value === "websocket" ? value : DEFAULT_TRANSPORT;
			return typeof value === "string" || typeof value === "number" ? String(value) : "";
		}
		function parseField(field, text, retryInitialDelayMs = DEFAULT_RETRY_INITIAL_DELAY_MS) {
			if (field === "usageDisplay") return USAGE_DISPLAY_MODES.some((mode) => mode === text) ? {
				kind: "set",
				value: text
			} : void 0;
			if (field === "usagePillStyle") return USAGE_PILL_STYLES.some((style) => style === text) ? {
				kind: "set",
				value: text
			} : void 0;
			if (field === "usagePanelStyle") {
				const value = USAGE_PANEL_STYLES.find((style) => style === text);
				return value ? {
					kind: "set",
					value
				} : void 0;
			}
			if (field === "usagePillBorder") return text === "true" || text === "false" ? {
				kind: "set",
				value: text === "true"
			} : void 0;
			if (field === "usagePillMonthlyBorder") return USAGE_PILL_MONTHLY_BORDER_MODES.some((mode) => mode === text) ? {
				kind: "set",
				value: text
			} : void 0;
			if (field === "appearanceTheme") return OPENCODE_GO_THEMES.some((theme) => theme === text) ? {
				kind: "set",
				value: text
			} : void 0;
			if (field === "sidebarQuotaStyle") {
				const value = SIDEBAR_QUOTA_STYLES.find((style) => style === text);
				return value ? {
					kind: "set",
					value
				} : void 0;
			}
			if (field === "showSidebarQuota" || field === "showComposerUsage" || field === "showModelMultiplier") return text === "true" || text === "false" ? {
				kind: "set",
				value: text === "true"
			} : void 0;
			if (field === "transport") return text === "http" || text === "websocket" ? {
				kind: "set",
				value: text
			} : void 0;
			if (field === "retryMode") return RETRY_MODES.some((mode) => mode === text) ? {
				kind: "set",
				value: text
			} : void 0;
			if (field === "retryStreamClosed") return text === "true" || text === "false" ? {
				kind: "set",
				value: text === "true"
			} : void 0;
			const trimmed = text.trim();
			if (field === "proxyURL") try {
				assertProxyURL(trimmed);
				return {
					kind: "set",
					value: trimmed
				};
			} catch {
				return;
			}
			if (!trimmed) return { kind: "clear" };
			if (field === "baseURL") try {
				const url = new URL(trimmed);
				return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password && !hasQueryOrFragment(url) ? {
					kind: "set",
					value: trimmed
				} : void 0;
			} catch {
				return;
			}
			const limit = NUMERIC_FIELD_LIMITS[field];
			if (limit === void 0) return void 0;
			const value = Number(trimmed);
			if (!Number.isFinite(value) || limit.step === 1 && !Number.isSafeInteger(value) || value < limit.min || limit.max !== void 0 && value > limit.max) return void 0;
			if (field === "retryMaxDelayMs" && value < retryInitialDelayMs) return void 0;
			return {
				kind: "set",
				value
			};
		}
		function isImmediateTextField(field) {
			return IMMEDIATE_TEXT_FIELDS.includes(field);
		}
		function overridden(snapshot, field) {
			return !!snapshot.user && Object.hasOwn(snapshot.user, field);
		}
		function editDraft(current, field, draft) {
			const next = new Map(current);
			next.set(field, draft);
			if (field === "retryMode" && draft.kind === "text" && draft.text === "always") for (const normalOnly of ["retryMaxRetries", "retryStreamClosed"]) {
				const pending = next.get(normalOnly);
				if (pending?.kind === "text" && !parseField(normalOnly, pending.text)) next.delete(normalOnly);
			}
			return next;
		}
		function setRetryCode(codes, code, enabled, baseOrder) {
			if (enabled === codes.includes(code)) return [...codes];
			if (!enabled) return codes.filter((entry) => entry !== code);
			if (baseOrder) {
				const baseIndex = baseOrder.indexOf(code);
				if (baseIndex >= 0) {
					const after = new Set(baseOrder.slice(baseIndex + 1));
					const insertAt = codes.findIndex((entry) => after.has(entry));
					if (insertAt >= 0) return [
						...codes.slice(0, insertAt),
						code,
						...codes.slice(insertAt)
					];
				}
			}
			return [...codes, code];
		}
		function retrySnapshotPlan(snapshot, drafts) {
			const currentPolicy = snapshot.value?.retryPolicy;
			const basePolicy = snapshot.base?.retryPolicy;
			const currentFields = resolveGoRetryFields(currentPolicy);
			const baseFields = resolveGoRetryFields(basePolicy);
			const stored = overridden(snapshot, "retryPolicy");
			const resolve = (field, current, base, isOverridden, enabled = true) => {
				const draft = drafts.get(field);
				const reset = draft?.kind === "clear";
				const text = draft?.kind === "text" ? draft.text : String(reset ? base : current);
				const write = reset ? draft : parseField(field, text, currentFields.initialDelayMs);
				const changed = draft?.kind === "text" && text !== String(current);
				return {
					value: write?.kind === "set" ? write.value : write?.kind === "clear" ? base : current,
					state: {
						text,
						invalid: enabled && !!draft && !write,
						overridden: !reset && (changed ? enabled && write?.kind === "set" : stored && isOverridden)
					}
				};
			};
			const preservedRetryableCodes = currentPolicy?.mode === "normal" ? currentFields.retryableCodes : baseFields.retryableCodes;
			const currentStreamClosed = preservedRetryableCodes.includes(STREAM_CLOSED_RETRY_CODE);
			const baseStreamClosed = baseFields.retryableCodes.includes(STREAM_CLOSED_RETRY_CODE);
			const { value: effectiveMode, state: retryMode } = resolve("retryMode", currentFields.mode, baseFields.mode, currentFields.mode !== baseFields.mode);
			const { value: effectiveMaxRetries, state: retryMaxRetries } = resolve("retryMaxRetries", currentPolicy?.mode === "always" ? baseFields.maxRetries : currentFields.maxRetries, baseFields.maxRetries, currentFields.mode === "normal" && (baseFields.mode !== "normal" || currentFields.maxRetries !== baseFields.maxRetries), effectiveMode === "normal");
			const { value: effectiveMaxDelayMs, state: retryMaxDelayMs } = resolve("retryMaxDelayMs", currentFields.maxDelayMs, baseFields.maxDelayMs, currentFields.maxDelayMs !== baseFields.maxDelayMs);
			const { value: effectiveStreamClosed, state: retryStreamClosed } = resolve("retryStreamClosed", currentStreamClosed, baseStreamClosed, currentFields.mode === "normal" && (baseFields.mode !== "normal" || currentStreamClosed !== baseStreamClosed), effectiveMode === "normal");
			const effectiveRetryableCodes = setRetryCode(preservedRetryableCodes, STREAM_CLOSED_RETRY_CODE, effectiveStreamClosed, baseFields.retryableCodes);
			if (effectiveMode === "normal" && effectiveRetryableCodes.length === 0) retryStreamClosed.invalid = true;
			const fields = {
				retryMode,
				retryMaxRetries,
				retryMaxDelayMs,
				retryStreamClosed
			};
			const draftEntries = RETRY_UI_FIELDS.flatMap((field) => {
				const draft = drafts.get(field);
				return draft === void 0 ? [] : [[field, draft]];
			});
			const invalid = RETRY_UI_FIELDS.some((field) => fields[field].invalid);
			const result = {
				fields,
				invalid,
				draftEntries,
				initialDelayMs: currentFields.initialDelayMs
			};
			if (!draftEntries.length || invalid) return result;
			const matchesBase = effectiveMode === baseFields.mode && effectiveMaxDelayMs === baseFields.maxDelayMs && (effectiveMode === "always" || effectiveMaxRetries === baseFields.maxRetries && (0, _deepseek_ai_dsh_client_store.shallowEqual)(effectiveRetryableCodes, baseFields.retryableCodes)) && currentFields.initialDelayMs === baseFields.initialDelayMs && currentFields.jitterRatio === baseFields.jitterRatio;
			const matchesCurrent = currentPolicy !== void 0 && effectiveMode === currentFields.mode && effectiveMaxDelayMs === currentFields.maxDelayMs && (effectiveMode === "always" || effectiveMaxRetries === currentFields.maxRetries && (0, _deepseek_ai_dsh_client_store.shallowEqual)(effectiveRetryableCodes, currentFields.retryableCodes));
			let op;
			if (matchesBase) {
				if (stored) op = {
					op: "unset",
					path: ["retryPolicy"]
				};
			} else if (!matchesCurrent) op = {
				op: "set",
				path: ["retryPolicy"],
				value: mergeGoRetryPolicy(currentPolicy, {
					mode: effectiveMode,
					maxRetries: effectiveMaxRetries,
					maxDelayMs: effectiveMaxDelayMs,
					retryableCodes: effectiveRetryableCodes
				})
			};
			return {
				...result,
				op
			};
		}
		function planDraft(snapshot, drafts) {
			const retry = retrySnapshotPlan(snapshot, drafts);
			const fields = {};
			const ops = [];
			const writes = /* @__PURE__ */ new Map();
			const applied = [];
			let invalid = retry.invalid;
			for (const field of TEXT_FIELDS) {
				if (isRetryUiField(field)) {
					fields[field] = retry.fields[field];
					continue;
				}
				const draft = isImmediateTextField(field) ? void 0 : drafts.get(field);
				const current = formatField(field, snapshot.value?.[field]);
				const baseText = formatField(field, snapshot.base?.[field]);
				const text = draft?.kind === "text" ? draft.text : draft?.kind === "clear" ? baseText : current;
				const stored = overridden(snapshot, field);
				const rawWrite = draft?.kind === "clear" ? draft : draft ? parseField(field, text) : void 0;
				const clearProxyToEmptyBase = field === "proxyURL" && draft?.kind === "text" && rawWrite?.kind === "set" && rawWrite.value === "" && baseText === "";
				const write = clearProxyToEmptyBase ? { kind: "clear" } : rawWrite;
				const changed = draft?.kind === "text" && !clearProxyToEmptyBase && (field === "proxyURL" && write?.kind === "set" ? write.value !== current : current !== text);
				const bad = !!draft && !write;
				fields[field] = {
					text,
					invalid: bad,
					overridden: draft?.kind === "clear" || clearProxyToEmptyBase ? false : changed ? write?.kind === "set" : stored
				};
				if (bad) invalid = true;
				if (write && (changed || (draft?.kind === "clear" || clearProxyToEmptyBase) && stored)) writes.set(field, write);
			}
			for (const [field, draft] of drafts) {
				const write = writes.get(field);
				if (!write) continue;
				ops.push(write.kind === "clear" ? {
					op: "unset",
					path: [field]
				} : {
					op: "set",
					path: [field],
					value: write.value
				});
				applied.push([field, draft]);
			}
			if (retry.op) ops.push(retry.op);
			applied.push(...retry.draftEntries);
			return {
				fields,
				retryInitialDelayMs: retry.initialDelayMs,
				ops,
				applied,
				dirty: invalid || ops.length > 0,
				invalid
			};
		}
		// src/client/settings/account-actions.ts
		function operationId() {
			return Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
		}
		function createAccountActions(run, loadAccounts, refreshPool, onInvalid) {
			let addition;
			return {
				loadAccounts,
				refreshPool,
				setAccountMode: (mode) => run({
					kind: "set-account-mode",
					mode
				}),
				selectSingleAccount: (ref) => run({
					kind: "select-single-account",
					ref
				}),
				setAccountEnabled: (ref, value) => run({
					kind: "set-account-enabled",
					ref,
					value
				}),
				resetAddition: () => {
					addition = void 0;
				},
				addAccount: async (name, key) => {
					const label = name.trim();
					if (!label || label.length > 80 || !key.trim()) {
						onInvalid?.();
						return false;
					}
					if (addition?.name !== label) addition = {
						name: label,
						id: operationId()
					};
					const request = addition;
					const accepted = await run({
						kind: "add",
						id: request.id,
						name,
						key
					});
					if (accepted && request === addition) addition = void 0;
					return accepted;
				},
				renameAccount: (ref, name) => run({
					kind: "rename",
					ref,
					name
				}),
				removeAccount: (ref) => run({
					kind: "remove",
					ref
				}),
				replaceAccountKey: (ref, key) => run({
					kind: "replace-key",
					ref,
					key
				})
			};
		}
		// src/client/settings/account-status.ts
		function poolSelection(pool, accounts) {
			if (!(0, _deepseek_ai_dsh_client_store.shallowEqual)(pool.accounts.map((row) => row.ref), accounts.map((account) => account.apiKeyEnv))) return void 0;
			return pool.accounts.flatMap((row, index) => row.state === "configured" && row.duplicateOf === void 0 && accounts[index]?.enabled !== false ? [row.ref] : []);
		}
		var SectionAccounts = class {
			scope;
			services;
			blocked;
			publish;
			accountRows = /* @__PURE__ */ new Map();
			accountBusy = false;
			accountRefreshing = false;
			accountFailure;
			accountEpoch = 0;
			accountsIdentity = "";
			accountsLoaded = false;
			poolRequest = 0;
			poolStatus;
			poolRetry;
			disposed = false;
			replacing;
			constructor(scope, services, blocked, publish) {
				this.scope = scope;
				this.services = services;
				this.blocked = blocked;
				this.publish = publish;
				this.sync();
			}
			actions = createAccountActions((command) => this.run(command), () => {
				this.refresh(this.accountsLoaded);
			}, () => {
				if (!this.disposed) this.refreshPool();
			}, () => {
				this.failWrite();
			});
			get busy() {
				return this.accountBusy;
			}
			dispose() {
				this.disposed = true;
				this.accountEpoch++;
				this.cancelPoolRetry();
			}
			state() {
				const config = this.scope.getSnapshot().value ?? {};
				return {
					entries: visibleAccounts(config).map((account) => {
						const meta = this.accountRows.get(account.apiKeyEnv);
						if (!meta?.configured || account.enabled === false) return {
							...account,
							...meta
						};
						const { reading, failure, stale, refreshing } = this.services.usage.getSnapshot(account.apiKeyEnv);
						const failed = Boolean(failure || stale);
						return {
							...account,
							...meta,
							...reading,
							loading: refreshing,
							failed,
							...failed && reading ? { stale: true } : {},
							...failure?.message ? { problem: failure.message } : {}
						};
					}),
					mode: accountModeOf(config),
					activeRef: previewRefOf(config),
					...this.poolStatus ? { pool: this.poolStatus } : {},
					busy: this.accountBusy,
					blocked: this.blocked(),
					refreshing: this.accountRefreshing,
					failure: this.accountFailure
				};
			}
			sync() {
				const config = this.scope.getSnapshot().value ?? {};
				const accounts = visibleAccounts(config);
				const identity = JSON.stringify([
					accounts.map((account) => [
						account.id,
						account.apiKeyEnv,
						account.enabled !== false
					]),
					accountModeOf(config),
					config.singleAccountId,
					config.baseURL,
					config.proxyURL
				]);
				if (identity === this.accountsIdentity) return;
				this.poolRequest++;
				this.cancelPoolRetry();
				this.poolStatus = void 0;
				this.accountsIdentity = identity;
				this.accountEpoch++;
				this.accountRows.clear();
				this.accountRefreshing = false;
				if (this.accountsLoaded) this.refresh(false);
			}
			refreshCredential(ref) {
				if (this.disposed) return;
				if (this.replacing === ref) this.replacing = void 0;
				if (!visibleAccounts(this.scope.getSnapshot().value ?? {}).some((account) => account.apiKeyEnv === ref)) return;
				this.accountEpoch++;
				this.poolRequest++;
				this.cancelPoolRetry();
				this.accountRows.delete(ref);
				this.services.usage.invalidate(ref);
				this.poolStatus = void 0;
				this.publish();
				if (this.accountsLoaded) this.refresh(false);
			}
			async refresh(force = true) {
				if (this.disposed) return;
				this.accountsLoaded = true;
				this.refreshPool();
				const epoch = ++this.accountEpoch;
				const accounts = [...visibleAccounts(this.scope.getSnapshot().value ?? {})];
				this.accountRefreshing = true;
				this.publish();
				try {
					const described = await this.services.describeCredentials(accounts.map((account) => account.apiKeyEnv));
					if (this.disposed || epoch !== this.accountEpoch) return;
					if (!described.ok) {
						this.accountFailure = "read";
						this.markUnreadable(accounts, described.error instanceof Error ? described.error.message : String(described.error));
						return;
					}
					this.accountFailure = void 0;
					const reads = [];
					for (const { apiKeyEnv: ref, enabled } of accounts) {
						const info = described.value[ref];
						this.accountRows.set(ref, {
							configured: !!info?.configured,
							writable: info?.writable ?? true
						});
						if (enabled === false) continue;
						if (info?.configured) reads.push(this.services.usage.readAccount(ref, force));
						else if (this.services.usage.getSnapshot(ref).reading) this.services.usage.invalidate(ref);
					}
					this.publish();
					await Promise.allSettled(reads);
				} catch (error) {
					if (epoch === this.accountEpoch) {
						this.accountFailure = "read";
						this.markUnreadable(accounts, error instanceof Error ? error.message : String(error));
					}
				} finally {
					if (!this.disposed && epoch === this.accountEpoch) {
						this.accountRefreshing = false;
						this.publish();
					}
				}
			}
			cancelPoolRetry() {
				if (this.poolRetry !== void 0) clearTimeout(this.poolRetry);
				this.poolRetry = void 0;
			}
			refreshPool() {
				const request = ++this.poolRequest;
				this.cancelPoolRetry();
				const config = this.scope.getSnapshot().value ?? {};
				const enabled = new Set(enabledAccounts(config).map((account) => account.id));
				const accounts = visibleAccounts(config).map((account) => ({
					...account,
					enabled: enabled.has(account.id)
				}));
				const delays = [
					150,
					500,
					1200
				];
				const read = async (attempt) => {
					try {
						const result = await this.services.readPool();
						if (this.disposed || request !== this.poolRequest) return;
						const delay = delays[attempt];
						if (!result.ok) {
							this.poolStatus = void 0;
							this.publish();
							return;
						}
						const pool = result.value;
						const expected = poolSelection(pool, accounts);
						const matching = expected && (0, _deepseek_ai_dsh_client_store.shallowEqual)(pool.eligibleRefs, expected);
						this.poolStatus = matching ? pool : void 0;
						this.publish();
						if (delay !== void 0 && this.accountsLoaded && (!matching || pool.accounts.some((row, i) => row.state === "unknown" && accounts[i]?.enabled !== false))) this.poolRetry = setTimeout(() => {
							this.poolRetry = void 0;
							if (this.disposed || request !== this.poolRequest || !this.accountsLoaded) return;
							read(attempt + 1);
						}, delay);
					} catch {
						if (!this.disposed && request === this.poolRequest) {
							this.poolStatus = void 0;
							this.publish();
						}
					}
				};
				read(0);
			}
			markUnreadable(accounts, message) {
				const problem = message.length > 200 ? message.slice(0, 200) + "…" : message;
				for (const account of accounts) this.accountRows.set(account.apiKeyEnv, {
					failed: true,
					problem
				});
				this.publish();
			}
			failWrite() {
				if (this.disposed || this.accountBusy || this.blocked()) return;
				this.accountFailure = "write";
				this.publish();
			}
			async run(command) {
				if (this.disposed || this.accountBusy || this.blocked()) return false;
				if (command.kind === "replace-key") {
					if (this.accountRows.get(command.ref)?.writable === false) return false;
					if (!isValidAccountApiKey(command.key)) {
						this.failWrite();
						return false;
					}
					this.replacing = command.ref;
				} else {
					if (!this.scope.getSnapshot().writable) return false;
					if (command.kind === "add" && (!command.name.trim() || command.name.trim().length > 80 || !isValidAccountApiKey(command.key))) {
						this.failWrite();
						return false;
					}
					if (command.kind === "rename" && (!command.name.trim() || command.name.trim().length > 80)) {
						this.failWrite();
						return false;
					}
				}
				const ownsRemovedKey = command.kind === "remove" && visibleAccounts(this.scope.getSnapshot().value ?? {}).some((account) => account.apiKeyEnv === command.ref && ownsAccountCredential(account));
				this.accountBusy = true;
				this.accountFailure = void 0;
				this.publish();
				try {
					const accepted = await this.services.execute(command) === "applied";
					if (!accepted) this.accountFailure = ownsRemovedKey ? "remove" : "write";
					if (accepted && this.replacing) this.refreshCredential(this.replacing);
					return accepted;
				} catch {
					this.accountFailure = ownsRemovedKey ? "remove" : "write";
					return false;
				} finally {
					this.replacing = void 0;
					this.accountBusy = false;
					this.publish();
				}
			}
		};
		// src/client/settings/controller.ts
		const OPENCODE_GO_NS = SETTINGS_NAMESPACE;
		var OpencodeGoSectionController = class {
			scope;
			services;
			drafts = /* @__PURE__ */ new Map();
			store;
			unsubscribe;
			saving = false;
			failed = false;
			pickerSaving = false;
			pickerFailed = false;
			effortFailed = false;
			enabledFailed = false;
			sidebarEntryFailed = false;
			writeFailed;
			immediateSaving = 0;
			modelBudgetSaving = false;
			face;
			syncing = false;
			disposed = false;
			accounts;
			constructor(scope, services) {
				this.scope = scope;
				this.services = services;
				this.accounts = new SectionAccounts(scope, services, () => this.blocked(), () => this.publish());
				this.store = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)(this.projection());
				const stopCatalog = services.catalog.subscribe(() => this.publish());
				const stopUsage = services.usage.subscribe(() => this.publish());
				const stopSettings = scope.subscribe(() => {
					this.syncing = true;
					try {
						services.catalog.syncEndpoint();
						services.usage.syncSettings();
						this.accounts.sync();
					} finally {
						this.syncing = false;
					}
					this.publish();
				});
				this.unsubscribe = () => {
					stopSettings();
					stopCatalog();
					stopUsage();
				};
			}
			dispose() {
				this.disposed = true;
				this.accounts.dispose();
				this.services.catalog.dispose();
				this.services.usage.dispose();
				this.unsubscribe();
			}
			publish() {
				if (!this.disposed && !this.syncing) this.store.set(this.projection());
			}
			blocked() {
				return this.saving || this.pickerSaving || this.immediateSaving > 0 || this.modelBudgetSaving;
			}
			projection() {
				const snapshot = this.scope.getSnapshot();
				const plan = planDraft(snapshot, this.drafts);
				return {
					status: snapshot.status,
					writable: snapshot.writable,
					dirty: plan.dirty,
					invalid: plan.invalid,
					saving: this.saving || this.accounts.busy || this.immediateSaving > 0,
					failed: this.failed,
					accounts: this.accounts.state(),
					enabled: snapshot.value?.enabled ?? true,
					sidebarEntry: snapshot.value?.sidebarEntry === true,
					sidebarEntryFailed: this.sidebarEntryFailed,
					...this.writeFailed === void 0 ? {} : { writeFailed: this.writeFailed },
					...plan.fields,
					retryInitialDelayMs: plan.retryInitialDelayMs,
					appliedAppearanceTheme: snapshot.value?.appearanceTheme ?? "native",
					autoEnableNewModels: snapshot.value?.autoEnableNewModels !== false,
					knownModelIds: snapshot.value?.knownModelIds ?? [],
					deferredModelIds: snapshot.value?.deferredModelIds ?? [],
					modelVisibility: snapshot.value?.modelVisibility ?? {},
					pickerSaving: this.pickerSaving,
					pickerFailed: this.pickerFailed,
					modelDefaultEffort: snapshot.value?.modelDefaultEffort ?? {},
					effortFailed: this.effortFailed,
					modelContextWindows: snapshot.value?.modelContextWindows ?? {},
					modelBudgetSaving: this.modelBudgetSaving,
					enabledFailed: this.enabledFailed,
					models: this.services.catalog.getSnapshot()
				};
			}
			edit(field, text) {
				if (isImmediateTextField(field)) {
					const write = parseField(field, text);
					if (write === void 0) {
						this.writeFailed = field;
						this.publish();
						return;
					}
					this.writeImmediate(field, write);
					return;
				}
				this.editStaged(field, {
					kind: "text",
					text
				});
			}
			editStaged(field, draft) {
				this.drafts = editDraft(this.drafts, field, draft);
				this.failed = false;
				this.publish();
			}
			async writeImmediate(field, write) {
				if (this.saving || this.pickerSaving || this.accounts.busy || !this.scope.getSnapshot().writable) return;
				this.immediateSaving++;
				if (this.writeFailed === field) this.writeFailed = void 0;
				this.publish();
				try {
					if (!(write.kind === "clear" ? await this.scope.unset(field) : await this.scope.set(field, write.value))) this.writeFailed = field;
				} catch {
					this.writeFailed = field;
				} finally {
					this.immediateSaving--;
					this.publish();
				}
			}
			resetField(field) {
				if (isImmediateTextField(field)) {
					this.writeImmediate(field, { kind: "clear" });
					return;
				}
				this.editStaged(field, { kind: "clear" });
			}
			async save() {
				const snapshot = this.scope.getSnapshot();
				if (this.blocked() || this.accounts.busy || !snapshot.writable) return;
				const plan = planDraft(snapshot, this.drafts);
				if (!plan.dirty || plan.invalid) return;
				this.saving = true;
				this.failed = false;
				this.publish();
				try {
					const accepted = await this.scope.mutate(plan.ops, snapshot.revision);
					this.failed = !accepted;
					if (accepted) {
						for (const [field, draft] of plan.applied) if (this.drafts.get(field) === draft) this.drafts.delete(field);
					}
				} catch {
					this.failed = true;
				} finally {
					this.saving = false;
					this.publish();
				}
			}
			async setEnabled(next) {
				await this.writePickerSetting("enabled", () => this.scope.set("enabled", next));
			}
			async setSidebarEntry(next) {
				await this.writePickerSetting("sidebarEntry", () => this.scope.set("sidebarEntry", next));
			}
			async setAutoEnableNewModels(next) {
				const { value, revision } = this.scope.getSnapshot();
				if (!value || revision === void 0 || this.disposed) return;
				await this.writePickerSetting("modelVisibility", async () => {
					await this.services.catalog.refresh();
					const models = this.services.catalog.getSnapshot();
					if (this.disposed || models.status !== "ready" || models.refreshing || models.stale) return false;
					const current = this.scope.getSnapshot();
					if (!current.writable || current.revision !== revision) return false;
					return this.scope.mutate(autoEnableModelOps(models.entries, value, next), revision);
				});
			}
			async setModelEnabled(id, next) {
				const ids = typeof id === "string" ? [id] : id;
				const models = this.services.catalog.getSnapshot();
				const missing = new Set(models.status === "ready" ? models.entries.filter((model) => model.configurationMissing).map((model) => model.id) : []);
				const validIds = [...new Set(ids.filter((key) => key.length > 0 && !missing.has(key)))];
				const { revision } = this.scope.getSnapshot();
				if (validIds.length === 0 || revision === void 0) return false;
				const ops = validIds.map((id) => ({
					op: "set",
					path: ["modelVisibility", id],
					value: next
				}));
				return this.writePickerSetting("modelVisibility", () => this.scope.mutate(ops, revision));
			}
			async setModelDefaultEffort(id, effort) {
				if (!id) return false;
				const trimmed = effort?.trim() || void 0;
				const models = this.services.catalog.getSnapshot();
				if (models.status === "ready") {
					const entry = models.entries.find((model) => model.id === id);
					if (!entry || entry.configurationMissing) return false;
					if (trimmed !== void 0 && !entry.efforts?.includes(trimmed)) return false;
				}
				const { revision, base } = this.scope.getSnapshot();
				if (revision === void 0) return false;
				const baseMap = base?.modelDefaultEffort;
				const hasBaseEffort = Boolean(baseMap && Object.hasOwn(baseMap, id) && baseMap[id]?.trim());
				const op = trimmed !== void 0 ? {
					op: "set",
					path: ["modelDefaultEffort", id],
					value: trimmed
				} : hasBaseEffort ? {
					op: "set",
					path: ["modelDefaultEffort", id],
					value: ""
				} : {
					op: "unset",
					path: ["modelDefaultEffort", id]
				};
				return this.writePickerSetting("modelDefaultEffort", () => this.scope.mutate([op], revision));
			}
			async setModelContextWindow(id, value) {
				const { value: settings, revision, writable } = this.scope.getSnapshot();
				if (this.disposed || !writable || !settings || revision === void 0 || this.blocked() || this.accounts.busy) return false;
				if (id.length === 0) return false;
				if (value !== null && (!Number.isSafeInteger(value) || value <= 0)) return false;
				const op = value === null ? {
					op: "unset",
					path: ["modelContextWindows", id]
				} : {
					op: "set",
					path: ["modelContextWindows", id],
					value
				};
				this.modelBudgetSaving = true;
				this.publish();
				try {
					return await this.scope.mutate([op], revision);
				} catch {
					return false;
				} finally {
					this.modelBudgetSaving = false;
					this.publish();
				}
			}
			async writePickerSetting(field, write) {
				const { writable } = this.scope.getSnapshot();
				if (this.disposed || this.blocked() || this.accounts.busy || !writable) return false;
				this.pickerSaving = true;
				if (field === "enabled") this.enabledFailed = false;
				else if (field === "sidebarEntry") this.sidebarEntryFailed = false;
				else if (field === "modelDefaultEffort") this.effortFailed = false;
				else this.pickerFailed = false;
				this.publish();
				try {
					const accepted = await write();
					if (field === "enabled") this.enabledFailed = !accepted;
					else if (field === "sidebarEntry") this.sidebarEntryFailed = !accepted;
					else if (field === "modelDefaultEffort") this.effortFailed = !accepted;
					else this.pickerFailed = !accepted;
					return accepted;
				} catch {
					if (field === "enabled") this.enabledFailed = true;
					else if (field === "sidebarEntry") this.sidebarEntryFailed = true;
					else if (field === "modelDefaultEffort") this.effortFailed = true;
					else this.pickerFailed = true;
					return false;
				} finally {
					this.pickerSaving = false;
					this.publish();
				}
			}
			inject() {
				this.face ??= {
					hooks: { opencodeGo: this.store },
					loadModels: () => this.loadModels(),
					setEnabled: (next) => {
						this.setEnabled(next);
					},
					setSidebarEntry: (next) => {
						this.setSidebarEntry(next);
					},
					setAutoEnableNewModels: (next) => {
						this.setAutoEnableNewModels(next);
					},
					setModelEnabled: (id, next) => this.setModelEnabled(id, next),
					setModelDefaultEffort: (id, effort) => this.setModelDefaultEffort(id, effort),
					setModelContextWindow: (id, value) => this.setModelContextWindow(id, value),
					edit: (field, text) => this.edit(field, text),
					resetField: (field) => this.resetField(field),
					save: () => {
						this.save();
					},
					discard: () => {
						this.drafts.clear();
						this.failed = false;
						this.publish();
					},
					...this.accounts.actions
				};
				return this.face;
			}
			loadModels() {
				this.services.catalog.refresh();
			}
		};
		// src/client/settings/Accounts.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/settings/Accounts.module.css", ".l1dBXW_accounts{flex-direction:column;gap:10px;margin:12px 0 2px;padding:4px 0;display:flex}.l1dBXW_accountsScope{flex-direction:column;gap:10px;min-width:0;display:flex;container-type:inline-size}.l1dBXW_accountRow{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);transition:border-color .12s,background .12s;position:relative}.l1dBXW_accountRow[data-open=true]{border-color:var(--go-border-elevated);box-shadow:var(--go-card-shadow)}.l1dBXW_accountRowInner{border-radius:inherit;overflow:hidden}.l1dBXW_accountToggle:focus-visible,.l1dBXW_accountRetry:focus-visible{outline:var(--go-focus-width) solid var(--go-border-strong);outline-offset:2px;border-radius:var(--go-radius-small)}.l1dBXW_accountNameCell{align-items:center;gap:6px;min-width:0;display:inline-flex}.l1dBXW_accountName{white-space:nowrap;text-overflow:ellipsis;min-width:0;font-size:var(--go-fs-sm);color:var(--go-text);flex:0 auto;font-weight:600;overflow:hidden}.l1dBXW_accountDot{background:var(--go-success);border-radius:50%;flex:none;width:6px;height:6px}.l1dBXW_accountDot[data-off=true]{background:var(--go-warning)}.l1dBXW_accountBar{background:var(--go-track);width:100%;height:3px;display:block;position:relative;overflow:hidden}.l1dBXW_accountBarFill{background:color-mix(in srgb, var(--go-text) 48%, transparent);border-radius:0 99px 99px 0;height:100%;display:block}.l1dBXW_accountBar[data-level=high] .l1dBXW_accountBarFill{background:var(--go-warning)}.l1dBXW_accountBar[data-level=limited] .l1dBXW_accountBarFill{background:var(--go-danger)}.l1dBXW_accountToggle{border-radius:var(--go-radius-small);width:22px;height:22px;color:var(--go-muted);cursor:pointer;background:0 0;border:0;flex:none;place-items:center;padding:0;display:grid}.l1dBXW_accountToggle:hover{background:var(--go-surface-2);color:var(--go-text)}.l1dBXW_accountProblems{align-items:baseline;gap:8px;padding:0 12px 10px 76px;display:flex}.l1dBXW_accountRetry{font:inherit;font-size:var(--go-fs-xs);color:var(--go-accent);cursor:pointer;background:0 0;border:none;flex:none;padding:0;line-height:1.5}.l1dBXW_accountRetry:disabled{color:var(--go-muted);cursor:default}.l1dBXW_accountDetail{border-top:1px solid var(--go-border-subtle);background:var(--go-surface-drawer);flex-direction:column;gap:10px;padding:10px 12px 12px;display:flex}.l1dBXW_accountManageStrip{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 12px;padding:7px 10px;display:flex}.l1dBXW_accountManageMeta{font-size:var(--go-fs-xs);color:var(--go-muted-soft);flex-wrap:wrap;align-items:center;gap:6px;line-height:1.4;display:inline-flex}.l1dBXW_accountManageState{color:var(--go-muted);align-items:center;gap:5px;display:inline-flex}.l1dBXW_accountActions{flex-wrap:wrap;align-items:center;gap:6px;margin-left:auto;display:flex}.l1dBXW_accountActions .l1dBXW_accountRemoveBtn,.l1dBXW_accountEditorActions .l1dBXW_accountRemoveBtn{color:var(--go-danger);border-color:color-mix(in srgb, var(--go-danger) 35%, var(--go-border))}.l1dBXW_accountActions .l1dBXW_accountRemoveBtn:hover:not(:disabled),.l1dBXW_accountEditorActions .l1dBXW_accountRemoveBtn:hover:not(:disabled){background:color-mix(in srgb, var(--go-danger) 12%, transparent);border-color:var(--go-danger)}.l1dBXW_accountUsage{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;display:grid}.l1dBXW_accountBentoTile{border:1px solid var(--go-border-elevated);border-radius:var(--go-radius-control);background:var(--go-surface-3);min-width:0;box-shadow:var(--go-tile-shadow);flex-direction:column;gap:6px;padding:9px 10px;display:flex}.l1dBXW_accountBentoTop{justify-content:space-between;align-items:baseline;gap:6px;min-width:0;display:flex}.l1dBXW_accountBentoLabel{font-size:var(--go-fs-2xs);color:var(--go-muted);white-space:nowrap;line-height:1.4}.l1dBXW_accountBentoPct{font-family:var(--go-number-font);font-size:var(--go-fs-lg);font-variant-numeric:tabular-nums;color:var(--go-text);font-weight:600;line-height:1.15}.l1dBXW_accountUsage progress{appearance:none;background:var(--go-track);--go-progress:var(--go-accent);width:100%;height:5px;accent-color:var(--go-progress);border:0;border-radius:99px;margin:0;display:block;overflow:hidden}.l1dBXW_accountUsage progress::-webkit-progress-bar{background:0 0}.l1dBXW_accountUsage progress::-webkit-progress-value{background:var(--go-progress);border-radius:99px}.l1dBXW_accountUsage progress::-moz-progress-bar{background:var(--go-progress);border-radius:99px}.l1dBXW_accountUsage progress[data-level=high]{--go-progress:var(--go-warning)}.l1dBXW_accountUsage progress[data-level=limited]{--go-progress:var(--go-danger)}.l1dBXW_accountBentoReset{font-size:var(--go-fs-2xs);color:var(--go-muted);font-variant-numeric:tabular-nums;text-overflow:ellipsis;white-space:nowrap;line-height:1.4;overflow:hidden}.l1dBXW_addAccount{min-height:30px}.l1dBXW_accountEditor{border:1px solid var(--go-border-elevated);border-radius:var(--go-radius-control);background:var(--go-surface-elevated);flex-direction:column;gap:8px;margin:0 12px 12px;padding:10px 12px;display:flex}.l1dBXW_accountEditorHead{align-items:baseline;gap:6px;min-width:0;display:flex}.l1dBXW_accountEditorTitle{font-size:var(--go-fs-xs);color:var(--go-text);flex:none;font-weight:600;line-height:1.5}.l1dBXW_accountEditorFor{min-width:0;font-size:var(--go-fs-xs);color:var(--go-muted);overflow-wrap:anywhere;line-height:1.5}.l1dBXW_accountField{font-size:var(--go-fs-xs);color:var(--go-muted);flex-direction:column;gap:5px;line-height:1.5;display:flex}.l1dBXW_keyToggle{border-radius:var(--go-radius-small);width:28px;height:28px;color:var(--go-muted);cursor:pointer;background:0 0;border:0;place-items:center;padding:0;display:inline-grid;position:absolute;right:4px}.l1dBXW_keyToggle:hover:not(:disabled){color:var(--go-text);background:var(--go-surface-2)}.l1dBXW_keyToggle:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}.l1dBXW_keyToggle:disabled{opacity:.45;cursor:default}.l1dBXW_accountEditorActions{align-items:center;gap:8px;margin-top:2px;display:flex}.l1dBXW_accountsCard{background:var(--go-surface-panel)}.l1dBXW_cardFolded{flex:none}.l1dBXW_cardSub{overflow-wrap:anywhere;min-width:0;max-width:100%;font-size:var(--go-fs-xs);color:var(--go-muted);flex:none;line-height:1.45}.l1dBXW_cardStamp{font-size:var(--go-fs-xs);white-space:nowrap;color:var(--go-muted-soft);flex:none;line-height:1.5}.l1dBXW_cardTriggerStatic{min-width:0;min-height:28px;font:inherit;text-align:left;color:inherit;background:0 0;border:none;flex-direction:column;flex:200px;align-items:flex-start;gap:3px;margin:0;padding:0;display:flex}.l1dBXW_foldText{line-height:1}.l1dBXW_chevron,.l1dBXW_chevronOpen{width:14px;height:14px;color:var(--go-muted);flex:none;transition:transform .15s}.l1dBXW_chevron{transform:rotate(-90deg)}@container (width<=620px){.l1dBXW_accountProblems{padding-left:12px}}@container (width<=639.98px){.l1dBXW_accountToggle{width:20px;height:20px}}@container (width<=440px){.l1dBXW_cardStamp{display:none}.l1dBXW_accountManageStrip{padding:8px}.l1dBXW_accountActions{margin-left:0}.l1dBXW_accountUsage{grid-template-columns:minmax(0,1fr)}}@media (prefers-reduced-motion:reduce){.l1dBXW_chevron,.l1dBXW_chevronOpen{transition:none}}.l1dBXW_poolHead{cursor:pointer;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:4px 12px;padding:12px 14px;display:grid}.l1dBXW_poolState{color:var(--go-muted);font-size:var(--go-fs-xs);font-variant-numeric:tabular-nums;overflow-wrap:anywhere;grid-column:1/-1;padding-left:13px;line-height:1.5}.l1dBXW_poolMeters{color:var(--go-muted);font-size:var(--go-fs-xs);grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding:0 14px 15px;display:grid}.l1dBXW_poolMeters strong{color:var(--go-text);font-variant-numeric:tabular-nums}.l1dBXW_poolMeters .l1dBXW_accountBar{border-radius:5px;height:5px;margin-top:6px}.l1dBXW_poolMeters .l1dBXW_accountBar[data-level=ok] .l1dBXW_accountBarFill{background:var(--go-accent)}@container (width<=390px){.l1dBXW_poolMeters{grid-template-columns:1fr;gap:8px}}.l1dBXW_poolActions{flex-wrap:wrap;justify-content:flex-end;max-width:100%}.l1dBXW_poolDot{background:var(--go-muted-soft);border-radius:50%;flex:none;width:7px;height:7px}.l1dBXW_poolDot[data-tone=ready]{background:var(--go-success)}.l1dBXW_poolDot[data-tone=warning]{background:var(--go-warning)}.l1dBXW_poolDot[data-tone=error]{background:var(--go-danger)}.l1dBXW_poolState [data-tone=warning]{color:var(--go-warning)}.l1dBXW_poolState [data-tone=error]{color:var(--go-danger)}.l1dBXW_modeSelector{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);grid-template-columns:repeat(2,minmax(0,1fr));gap:3px;padding:3px;display:grid}.l1dBXW_modeSelector button{border-radius:var(--go-radius-small);color:var(--go-muted);font:inherit;font-size:var(--go-fs-sm);cursor:pointer;background:0 0;border:1px solid #0000;padding:7px 6px}.l1dBXW_modeSelector button:hover:not(:disabled){color:var(--go-text)}.l1dBXW_modeSelector button[aria-pressed=true]{background:var(--go-surface-elevated);color:var(--go-text);border-color:var(--go-border-subtle);box-shadow:var(--go-tile-shadow);font-weight:600}.l1dBXW_modeSelector button:disabled{cursor:default;opacity:.65}.l1dBXW_accountRow[data-active=true]{border-color:var(--go-accent)}.l1dBXW_pick{cursor:pointer;place-items:center;width:32px;height:30px;display:grid}.l1dBXW_pick input{width:16px;height:16px;cursor:inherit;accent-color:var(--go-accent);margin:0}.l1dBXW_pick input:disabled{cursor:default}.l1dBXW_modeSelector button:focus-visible,.l1dBXW_pick input:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}");
		var Accounts_module_css_default = {
			"accountActions": "l1dBXW_accountActions",
			"accountBar": "l1dBXW_accountBar",
			"accountBarFill": "l1dBXW_accountBarFill",
			"accountBentoLabel": "l1dBXW_accountBentoLabel",
			"accountBentoPct": "l1dBXW_accountBentoPct",
			"accountBentoReset": "l1dBXW_accountBentoReset",
			"accountBentoTile": "l1dBXW_accountBentoTile",
			"accountBentoTop": "l1dBXW_accountBentoTop",
			"accountDetail": "l1dBXW_accountDetail",
			"accountDot": "l1dBXW_accountDot",
			"accountEditor": "l1dBXW_accountEditor",
			"accountEditorActions": "l1dBXW_accountEditorActions",
			"accountEditorFor": "l1dBXW_accountEditorFor",
			"accountEditorHead": "l1dBXW_accountEditorHead",
			"accountEditorTitle": "l1dBXW_accountEditorTitle",
			"accountField": "l1dBXW_accountField",
			"accountManageMeta": "l1dBXW_accountManageMeta",
			"accountManageState": "l1dBXW_accountManageState",
			"accountManageStrip": "l1dBXW_accountManageStrip",
			"accountName": "l1dBXW_accountName",
			"accountNameCell": "l1dBXW_accountNameCell",
			"accountProblems": "l1dBXW_accountProblems",
			"accountRemoveBtn": "l1dBXW_accountRemoveBtn",
			"accountRetry": "l1dBXW_accountRetry",
			"accountRow": "l1dBXW_accountRow",
			"accountRowInner": "l1dBXW_accountRowInner",
			"accountToggle": "l1dBXW_accountToggle",
			"accountUsage": "l1dBXW_accountUsage",
			"accounts": "l1dBXW_accounts",
			"accountsCard": "l1dBXW_accountsCard",
			"accountsScope": "l1dBXW_accountsScope",
			"addAccount": "l1dBXW_addAccount",
			"cardFolded": "l1dBXW_cardFolded",
			"cardStamp": "l1dBXW_cardStamp",
			"cardSub": "l1dBXW_cardSub",
			"cardTriggerStatic": "l1dBXW_cardTriggerStatic",
			"chevron": "l1dBXW_chevron",
			"chevronOpen": "l1dBXW_chevronOpen",
			"foldText": "l1dBXW_foldText",
			"keyToggle": "l1dBXW_keyToggle",
			"modeSelector": "l1dBXW_modeSelector",
			"pick": "l1dBXW_pick",
			"poolActions": "l1dBXW_poolActions",
			"poolDot": "l1dBXW_poolDot",
			"poolHead": "l1dBXW_poolHead",
			"poolMeters": "l1dBXW_poolMeters",
			"poolState": "l1dBXW_poolState"
		};
		// src/client/settings/AccountEditor.tsx
		function compactDateTime(value, locale, t) {
			if (!Number.isFinite(Date.parse(value))) return t("usageResetUnknown");
			return formatDateTime(value, locale, {
				month: "numeric",
				day: "numeric",
				hour: "2-digit",
				minute: "2-digit"
			});
		}
		function AccountEditor({ editor, cancel, actions, t, state, disabled }) {
			const label = editor.name ?? "";
			const [name, setName] = (0, react.useState)(label);
			const [key, setKey] = (0, react.useState)("");
			const [showKey, setShowKey] = (0, react.useState)(false);
			const submit = async () => {
				if (editor.kind === "add" ? await actions.addAccount(name, key) : editor.kind === "rename" ? await actions.renameAccount(editor.ref, name) : editor.kind === "key" ? await actions.replaceAccountKey(editor.ref, key) : await actions.removeAccount(editor.ref)) cancel();
			};
			const editorTitle = (kind) => t(kind === "add" ? "accountAdd" : kind === "rename" ? "accountRename" : kind === "key" ? "accountReplaceKey" : "accountRemove");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
				className: Accounts_module_css_default.accountEditor,
				onSubmit: (event) => {
					event.preventDefault();
					submit();
				},
				onKeyDown: (event) => {
					if (event.key !== "Escape") return;
					event.preventDefault();
					event.stopPropagation();
					if (!state.busy) cancel();
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Accounts_module_css_default.accountEditorHead,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Accounts_module_css_default.accountEditorTitle,
							children: editorTitle(editor.kind)
						}), label ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Accounts_module_css_default.accountEditorFor,
							children: label
						}) : null]
					}),
					editor.kind === "remove" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: Section_module_css_default.hint,
						children: t("poolRemoveHint", { name })
					}) : null,
					editor.kind === "remove" && state.mode === "single" && editor.ref === state.activeRef ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: Section_module_css_default.failedNote,
						children: t("singleRemove")
					}) : null,
					editor.kind === "add" || editor.kind === "rename" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: Accounts_module_css_default.accountField,
						children: [t("accountName"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: Section_module_css_default.input,
							value: name,
							maxLength: 80,
							required: true,
							disabled: state.busy,
							autoFocus: true,
							onChange: (event) => {
								setName(event.target.value);
							}
						})]
					}) : null,
					editor.kind === "add" || editor.kind === "key" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: Accounts_module_css_default.accountField,
						children: [t("keyLabel"), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: Section_module_css_default.keyInputWrap,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: Section_module_css_default.input,
								type: showKey ? "text" : "password",
								autoComplete: "off",
								value: key,
								required: true,
								disabled: state.busy,
								autoFocus: editor.kind === "key",
								onChange: (event) => {
									setKey(event.target.value);
								}
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: Accounts_module_css_default.keyToggle,
								disabled: state.busy,
								"aria-pressed": showKey,
								"aria-label": t(showKey ? "accountKeyHide" : "accountKeyShow"),
								title: t(showKey ? "accountKeyHide" : "accountKeyShow"),
								onClick: () => {
									setShowKey((previous) => !previous);
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 16 16",
									width: "14",
									height: "14",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.4",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									"aria-hidden": "true",
									children: showKey ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2 2l12 12" }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6.4 6.5a2.3 2.3 0 0 0 3.1 3.1" }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4.2 4.6C2.8 5.5 1.8 6.8 1.5 8c.9 2.4 3.5 4 6.5 4 1.1 0 2.2-.2 3.1-.7" }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M7 4.1c.3 0 .7-.1 1-.1 3 0 5.6 1.6 6.5 4-.3.8-.9 1.6-1.6 2.2" })
									] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M1.5 8c.9-2.4 3.5-4 6.5-4s5.6 1.6 6.5 4c-.9 2.4-3.5 4-6.5 4s-5.6-1.6-6.5-4Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
										cx: "8",
										cy: "8",
										r: "2.1"
									})] })
								})
							})]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: Section_module_css_default.hint,
						children: t("accountKeyHint")
					})] }) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Accounts_module_css_default.accountEditorActions,
						children: [editor.kind === "remove" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							className: Accounts_module_css_default.accountRemoveBtn,
							variant: "outline",
							size: "sm",
							type: "submit",
							disabled,
							children: t(state.busy ? "saving" : "accountRemoveConfirm")
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							variant: "primary",
							size: "sm",
							type: "submit",
							disabled: editor.kind === "key" ? state.busy || state.blocked : disabled,
							children: t(state.busy ? "saving" : "accountConfirm")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							variant: "outline",
							size: "sm",
							type: "button",
							disabled: state.busy,
							onClick: cancel,
							children: t("accountCancel")
						})]
					})
				]
			});
		}
		function AccountDetails({ account, label, panelId, start, t, state, disabled, locale }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				id: panelId,
				className: Accounts_module_css_default.accountDetail,
				"data-account-detail": "",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: Accounts_module_css_default.accountManageStrip,
					"data-account-manage": "",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Accounts_module_css_default.accountManageMeta,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: Accounts_module_css_default.accountManageState,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Accounts_module_css_default.accountDot,
								"data-off": account.configured === false ? "true" : void 0,
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: account.configured === void 0 ? t(account.failed ? "accountsStatusUnknown" : "usageLoading") : account.configured ? t("keyConfigured") : t("keyMissing") })]
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Accounts_module_css_default.accountActions,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "outline",
								size: "sm",
								disabled,
								onClick: (event) => {
									start({
										kind: "rename",
										id: account.id,
										ref: account.apiKeyEnv,
										name: label
									}, event.currentTarget);
								},
								children: t("accountRename")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "outline",
								size: "sm",
								disabled: state.busy || state.blocked || account.writable === false,
								onClick: (event) => {
									start({
										kind: "key",
										id: account.id,
										ref: account.apiKeyEnv,
										name: label
									}, event.currentTarget);
								},
								children: t("accountReplaceKey")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								className: Accounts_module_css_default.accountRemoveBtn,
								variant: "outline",
								size: "sm",
								disabled,
								onClick: (event) => {
									start({
										kind: "remove",
										id: account.id,
										ref: account.apiKeyEnv,
										name: label
									}, event.currentTarget);
								},
								children: t("accountRemove")
							})
						]
					})]
				}), account.enabled === false ? null : account.usage ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: Accounts_module_css_default.accountUsage,
					"data-account-quotas": "",
					children: USAGE_WINDOWS.map((window) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Accounts_module_css_default.accountBentoTile,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Accounts_module_css_default.accountBentoTop,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Accounts_module_css_default.accountBentoLabel,
									children: t(`usage_${window}`)
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", {
									className: Accounts_module_css_default.accountBentoPct,
									children: [account.usage[window].percent, "%"]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
								"data-level": quotaLevel(account.usage[window]),
								max: 100,
								value: Math.min(100, account.usage[window].percent),
								"aria-label": `${label} ${t(`usage_${window}`)}`
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: Accounts_module_css_default.accountBentoReset,
								title: `${t("usageResets")} ${formatDateTime(account.usage[window].resetsAt, locale)}`,
								children: [
									t("usageResets"),
									" ",
									compactDateTime(account.usage[window].resetsAt, locale, t)
								]
							})
						]
					}, window))
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: Section_module_css_default.hint,
					children: t(account.loading ? "usageLoading" : "usageUnavailable")
				})]
			});
		}
		// src/client/settings/pool-summary.ts
		function poolSummary(state, t) {
			const pool = state.pool;
			const available = pool?.eligibleRefs.filter((ref) => !pool.coolingRefs?.includes(ref)).length;
			if (state.mode === "single") {
				const selected = state.entries.find((row) => row.apiKeyEnv === state.activeRef);
				return {
					enabled: !!selected,
					available,
					availability: t("modeSingle"),
					activity: selected?.name ?? t("singleChoose"),
					status: t(selected || !state.entries.length ? "singleHint" : "singleMissing")
				};
			}
			const enabled = state.entries.some((entry) => entry.enabled !== false);
			return {
				available,
				enabled,
				availability: available === void 0 ? t("accountsStatusUnknown") : t("poolAvailability", {
					ready: available,
					total: state.entries.length
				}),
				status: !enabled && state.entries.length ? t("poolPaused") : t("poolHint"),
				activity: pool?.loads ? t("poolLoad", {
					requests: pool.loads.reduce((sum, load) => sum + load.inFlight, 0),
					sessions: pool.loads.reduce((sum, load) => sum + load.sessions, 0)
				}) : t("accountsStatusUnknown")
			};
		}
		function rowStatus(state, index, t) {
			const row = state.entries[index];
			const health = state.pool?.accounts[index];
			const load = state.pool?.loads?.[index];
			const cooldown = load?.cooldown;
			const original = state.entries.find((entry) => entry.apiKeyEnv === health?.duplicateOf);
			const activity = load && state.entries.length > 1 && (load.inFlight || load.sessions) ? " · " + t("poolLoad", {
				requests: load.inFlight,
				sessions: load.sessions
			}) : "";
			if (row.enabled === false) return {
				tone: "muted",
				text: t("poolOff"),
				load: activity
			};
			if (original) return {
				tone: "warning",
				text: t("poolDuplicate", { name: original.name })
			};
			if (health?.state === "unavailable" || row.configured === false) return {
				tone: "error",
				text: t("keyMissing")
			};
			if (cooldown) {
				const key = cooldown.reason === "rate-limit" ? "poolCooling" : cooldown.reason === "quota" ? "poolQuota" : "poolCredential";
				const seconds = Math.max(0, Math.ceil((cooldown.until - Date.now()) / 1e3));
				return {
					tone: cooldown.reason === "credential" ? "error" : "warning",
					text: t(key, { seconds }),
					load: activity
				};
			}
			if (row.failed && row.configured === void 0) return {
				tone: "warning",
				text: t("accountsStatusUnknown")
			};
			if (row.loading && !row.usage) return {
				tone: "muted",
				text: t("usageLoading"),
				load: activity
			};
			if (state.mode === "single" && row.configured) return row.apiKeyEnv === state.activeRef ? {
				tone: "ready",
				text: t("singleCurrent"),
				load: activity
			} : {
				tone: "muted",
				text: t("keyConfigured")
			};
			if (health?.state !== "configured") return {
				tone: "muted",
				text: t("accountsStatusUnknown")
			};
			return {
				tone: "ready",
				text: t(load?.inFlight ? "poolBusy" : "poolIdle"),
				load: activity
			};
		}
		// src/client/settings/PoolAccountHeader.tsx
		function PoolAccountHeader({ group, state, actions, index, panelId, disabled, expanded, toggle, t }) {
			const account = state.entries[index];
			const label = account.name || t("accountDefault");
			const status = rowStatus(state, index, t);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Accounts_module_css_default.poolHead,
				"data-account-main": "",
				onClick: (event) => {
					if (!event.target.closest("button, input, label, [role=\"switch\"]")) toggle();
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: Accounts_module_css_default.accountNameCell,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Accounts_module_css_default.poolDot,
							"data-tone": status.tone,
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
							className: Accounts_module_css_default.accountName,
							title: label,
							children: label
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
						className: Accounts_module_css_default.pick,
						children: state.mode === "single" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "radio",
							name: group,
							checked: state.activeRef === account.apiKeyEnv,
							"aria-label": t("singleSelect", { name: label }),
							disabled,
							onChange: () => {
								actions.selectSingleAccount(account.apiKeyEnv);
							}
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: account.enabled !== false,
							"aria-label": t("poolEnable", { name: label }),
							disabled,
							onChange: (event) => {
								actions.setAccountEnabled(account.apiKeyEnv, event.target.checked);
							}
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: Accounts_module_css_default.accountToggle,
						"data-account-toggle": "",
						"aria-expanded": expanded,
						"aria-controls": panelId,
						"aria-label": t(expanded ? "accountsDetailsHide" : "accountsDetails", { name: label }),
						onClick: toggle,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronDownOutlineRegular, { className: expanded ? Accounts_module_css_default.chevronOpen : Accounts_module_css_default.chevron })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: Accounts_module_css_default.poolState,
						title: t("poolRecent"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							"data-tone": status.tone,
							children: status.text
						}), status.load]
					})
				]
			}), !expanded && account.usage && account.enabled !== false ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: Accounts_module_css_default.poolMeters,
				children: USAGE_WINDOWS.map((key) => {
					const window = account.usage[key];
					return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						title: resetCountdown(window.resetsAt, t),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: Accounts_module_css_default.accountBentoTop,
							children: [
								t(`usage_${key}`),
								" ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("strong", { children: [window.percent, "%"] })
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Accounts_module_css_default.accountBar,
							role: "progressbar",
							"data-level": quotaLevel(window),
							"aria-valuemin": 0,
							"aria-valuemax": 100,
							"aria-valuenow": window.percent,
							"aria-label": `${label} ${t(`usage_${key}`)}`,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Accounts_module_css_default.accountBarFill,
								style: { width: window.percent + "%" }
							})
						})]
					}, key);
				})
			}) : null] });
		}
		// src/client/settings/Accounts.tsx
		function stampText(at, locale) {
			const date = new Date(at);
			const time = formatDateTime(date, locale, {
				hour: "2-digit",
				minute: "2-digit"
			});
			return date.toDateString() === (/* @__PURE__ */ new Date()).toDateString() ? time : `${formatDateTime(date, locale, {
				year: "numeric",
				month: "numeric",
				day: "numeric"
			})} ${time}`;
		}
		function AccountsCard({ state, actions, writable, t, locale, defaultOpen = false, surface = "settings" }) {
			const collapsible = surface !== "page";
			const [open, setOpen] = (0, react.useState)(defaultOpen || !collapsible);
			const [expandedRefs, setExpandedRefs] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const [editor, setEditor] = (0, react.useState)(null);
			const disabled = state.busy || state.blocked || !writable;
			const group = (0, react.useId)();
			const total = state.entries.length;
			const toggleDetails = (ref) => {
				setExpandedRefs((previous) => {
					const next = new Set(previous);
					if (next.has(ref)) next.delete(ref);
					else next.add(ref);
					return next;
				});
			};
			const updatedAt = state.entries.reduce((latest, entry) => Math.max(latest, entry.updatedAt ?? 0), 0);
			(0, react.useEffect)(() => {
				actions.loadAccounts();
				const timer = setInterval(() => {
					if (document.visibilityState !== "hidden") actions.loadAccounts();
				}, 6e4);
				return () => {
					clearInterval(timer);
				};
			}, [actions.loadAccounts]);
			(0, react.useEffect)(() => {
				if (!open || !total) return;
				const timer = setInterval(() => {
					if (document.visibilityState !== "hidden") actions.refreshPool();
				}, 3e3);
				return () => clearInterval(timer);
			}, [
				actions.refreshPool,
				open,
				total
			]);
			const returnFocus = (0, react.useRef)(null);
			const addButton = (0, react.useRef)(null);
			const start = (next, trigger) => {
				returnFocus.current = trigger;
				if (next.kind === "add") actions.resetAddition();
				setEditor(next);
			};
			const cancel = () => {
				if (editor?.kind === "add") actions.resetAddition();
				setEditor((current) => current === editor ? null : current);
			};
			(0, react.useEffect)(() => {
				if (!editor && returnFocus.current) {
					const trigger = returnFocus.current;
					returnFocus.current = null;
					if (trigger.isConnected) trigger.focus();
					else addButton.current?.focus();
				}
				if (editor?.ref != null && !state.entries.some((entry) => entry.id === editor.id && entry.apiKeyEnv === editor.ref)) cancel();
			}, [state.entries, editor]);
			const pool = poolSummary(state, t);
			const summary = total > 1 || total > 0 && state.mode === "single" ? pool.activity : state.entries[0]?.name ?? t("accountsSummaryEmpty");
			const editorForm = editor ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AccountEditor, {
				editor,
				cancel,
				state,
				actions,
				disabled,
				t
			}, editor.kind) : null;
			const add = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
				ref: addButton,
				className: Accounts_module_css_default.addAccount,
				variant: "primary",
				size: "sm",
				disabled: disabled || total >= 20,
				onClick: (event) => {
					start({ kind: "add" }, event.currentTarget);
				},
				children: t("accountAdd")
			});
			const cardClass = surface === "page" ? Section_module_css_default.cardPage + " " + Accounts_module_css_default.accountsCard : open ? Section_module_css_default.card : Section_module_css_default.card + " " + Accounts_module_css_default.cardFolded;
			const foldTone = total === 0 ? "neutral" : pool.available ? "success" : "warning";
			const headerContent = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: Section_module_css_default.cardTriggerRow,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: Section_module_css_default.cardTitle,
					children: t("poolTitle")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: Section_module_css_default.foldBadge,
					"data-tone": foldTone,
					children: [
						total > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Section_module_css_default.foldDot,
							"aria-hidden": "true"
						}) : null,
						total > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Accounts_module_css_default.foldText,
							children: pool.availability
						}) : null,
						collapsible ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronDownOutlineRegular, { className: open ? Accounts_module_css_default.chevronOpen : Accounts_module_css_default.chevron }) : null
					]
				})]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: Accounts_module_css_default.cardSub,
				title: t("poolRecent"),
				children: summary
			})] });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: cardClass,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: Section_module_css_default.cardHead + " " + Section_module_css_default.accountsHead,
					children: [collapsible ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: Section_module_css_default.cardTrigger,
						"aria-expanded": open,
						"aria-controls": "opencode-go-accounts",
						onClick: () => {
							setOpen(!open);
						},
						children: headerContent
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Accounts_module_css_default.cardTriggerStatic,
						children: headerContent
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: Section_module_css_default.trailing + " " + Accounts_module_css_default.poolActions,
						children: [
							updatedAt > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: Accounts_module_css_default.cardStamp,
								title: formatDateTime(updatedAt, locale),
								children: [
									t("usageLastUpdated"),
									" ",
									stampText(updatedAt, locale)
								]
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "outline",
								size: "sm",
								disabled: state.refreshing,
								onClick: actions.loadAccounts,
								children: t(state.refreshing ? "usageRefreshing" : "accountsRefresh")
							}),
							open && !editor ? add : null
						]
					})]
				}), open ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					id: "opencode-go-accounts",
					className: Section_module_css_default.cardBody,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Accounts_module_css_default.modeSelector,
							role: "group",
							"aria-label": t("accountMode"),
							children: ["single", "smart"].map((mode) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": (state.mode ?? "smart") === mode,
								disabled,
								onClick: () => {
									if (mode !== state.mode) actions.setAccountMode(mode);
								},
								children: t(mode === "single" ? "modeSingle" : "modeSmart")
							}, mode))
						}),
						state.blocked ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: Section_module_css_default.hint,
							children: t("accountsBlocked")
						}) : null,
						state.failure ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: Section_module_css_default.failedNote,
							role: "alert",
							children: t(state.failure === "remove" ? "accountsRemoveKeyFailed" : state.failure === "read" ? "accountsReadFailed" : "accountsWriteFailed")
						}) : null,
						!total ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: Section_module_css_default.hint,
							children: t("accountsEmpty")
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: state.mode === "single" && total > 0 && !pool.enabled ? Section_module_css_default.failedNote : Section_module_css_default.hint,
							children: pool.status
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Accounts_module_css_default.accountsScope,
							children: [editor?.kind === "add" ? editorForm : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Accounts_module_css_default.accounts,
								children: state.entries.map((account, index) => {
									const label = account.name || t("accountDefault");
									const expanded = expandedRefs.has(account.apiKeyEnv);
									const panelId = `opencode-go-account-${index}`;
									return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: Accounts_module_css_default.accountRow,
										"data-account-row": account.apiKeyEnv,
										"data-active": state.mode === "single" && state.activeRef === account.apiKeyEnv || void 0,
										"data-open": expanded ? "true" : void 0,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: Accounts_module_css_default.accountRowInner,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PoolAccountHeader, {
													group,
													state,
													index,
													panelId,
													actions,
													t,
													disabled,
													expanded,
													toggle: () => toggleDetails(account.apiKeyEnv)
												}),
												account.failed ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: Accounts_module_css_default.accountProblems,
													role: "alert",
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
														className: Section_module_css_default.failedNote,
														children: account.problem ?? t(account.stale ? "usageStaleHint" : "usageRefreshFailed")
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														className: Accounts_module_css_default.accountRetry,
														disabled: state.refreshing,
														onClick: actions.loadAccounts,
														children: t("usageRetry")
													})]
												}) : null,
												expanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AccountDetails, {
													account,
													label,
													panelId,
													start,
													state,
													t,
													disabled,
													locale
												}) : null,
												editor?.ref === account.apiKeyEnv && editor.id === account.id ? editorForm : null
											]
										})
									}, account.id);
								})
							})]
						})
					]
				}) : null]
			});
		}
		// src/client/settings/Advanced.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/settings/Advanced.module.css", "._3fKc5q_probeBox{border:1px solid var(--go-border);border-radius:var(--go-radius-option);background:var(--go-surface-sunken);flex-direction:column;gap:8px;margin:6px 0 4px;padding:10px 12px;display:flex}._3fKc5q_probeHead{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 12px;display:flex}._3fKc5q_probeHead>._3fKc5q_probeHint{min-width:0;font-size:var(--go-fs-xs);flex:220px}._3fKc5q_probeResults{border-top:1px solid var(--go-border-subtle);flex-direction:column;gap:5px;padding-top:6px;display:flex}._3fKc5q_probeRow{font-size:var(--go-fs-xs);flex-wrap:wrap;align-items:baseline;gap:6px 8px;line-height:1.45;display:flex}._3fKc5q_probeDot{background:var(--go-danger);border-radius:50%;flex:none;align-self:center;width:6px;height:6px}._3fKc5q_probeRow[data-ok=true] ._3fKc5q_probeDot{background:var(--go-success)}._3fKc5q_probeName{color:var(--go-text);font-weight:600}._3fKc5q_probeDetail{color:var(--go-muted);font-family:var(--go-number-font);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}._3fKc5q_probeRow[data-ok=false] ._3fKc5q_probeDetail{color:var(--go-danger)}");
		var Advanced_module_css_default = {
			"probeBox": "_3fKc5q_probeBox",
			"probeDetail": "_3fKc5q_probeDetail",
			"probeDot": "_3fKc5q_probeDot",
			"probeHead": "_3fKc5q_probeHead",
			"probeHint": "_3fKc5q_probeHint",
			"probeName": "_3fKc5q_probeName",
			"probeResults": "_3fKc5q_probeResults",
			"probeRow": "_3fKc5q_probeRow"
		};
		// src/client/settings/Fields.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/settings/Fields.module.css", "._4qKejW_row{grid-template-columns:minmax(0,1fr) minmax(220px,280px);align-items:start;gap:4px 14px;padding:10px 0;display:grid}._4qKejW_rowWithSummary{align-items:center;padding:11px 0 13px}._4qKejW_rowOverrideDot{background:var(--go-accent);border-radius:50%;flex:none;width:6px;height:6px}._4qKejW_rowControlCol{flex-direction:column;gap:4px;min-width:0;display:flex}._4qKejW_rowSwitch{min-height:36px}._4qKejW_rowMeta{font-size:var(--go-fs-2xs);color:var(--go-muted);font-variant-numeric:tabular-nums;flex-wrap:wrap;align-items:center;gap:4px 10px;line-height:1.4;display:flex}._4qKejW_rowUnit{color:var(--go-accent);font-weight:500}._4qKejW_rowDefault{color:var(--go-muted-soft);overflow-wrap:anywhere}._4qKejW_rowReset{font:inherit;font-size:var(--go-fs-2xs);color:var(--go-muted);cursor:pointer;text-underline-offset:2px;background:0 0;border:0;margin-left:auto;padding:0;line-height:1.4;text-decoration:underline}._4qKejW_rowReset:hover:not(:disabled){color:var(--go-accent)}._4qKejW_rowReset:disabled{opacity:.5;cursor:default;text-decoration:none}._4qKejW_rowReset:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px;border-radius:var(--go-radius-small)}._4qKejW_rowInvalidDetail{opacity:.92;font-weight:400}._4qKejW_seg{box-sizing:border-box;border:1px solid var(--go-border);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);flex:1;min-width:0;padding:3px;display:flex;position:relative}._4qKejW_segThumb{box-sizing:border-box;border:1px solid var(--go-border-elevated);border-radius:var(--go-radius-option);background:var(--go-surface-3);width:calc(50% - 3px);box-shadow:var(--go-tile-shadow);transition:transform .16s cubic-bezier(.2,0,0,1);position:absolute;top:3px;bottom:3px;left:3px}._4qKejW_seg[data-count=\"3\"] ._4qKejW_segThumb{width:calc(33.3333% - 2px)}._4qKejW_seg[data-index=\"1\"] ._4qKejW_segThumb{transform:translate(100%)}._4qKejW_seg[data-index=\"2\"] ._4qKejW_segThumb{transform:translate(200%)}._4qKejW_segOption{border-radius:var(--go-radius-option);min-width:0;font:inherit;font-size:var(--go-fs-xs);color:var(--go-muted);text-overflow:ellipsis;white-space:nowrap;cursor:pointer;background:0 0;border:0;flex:1 1 0;padding:4px 8px;line-height:1.5;transition:color .16s;position:relative;overflow:hidden}._4qKejW_segOption:hover:not(:disabled){color:var(--go-text)}._4qKejW_segOption[aria-checked=true]{color:var(--go-text);font-weight:600}._4qKejW_segOption:disabled{opacity:.55;cursor:default}._4qKejW_segOption:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}@container (width<=560px){._4qKejW_row{grid-template-columns:minmax(0,1fr) minmax(200px,240px)}}@container (width<=440px){._4qKejW_row{grid-template-columns:minmax(0,1fr);gap:6px}}@media (prefers-reduced-motion:reduce){._4qKejW_segThumb,._4qKejW_segOption{transition:none}}");
		var Fields_module_css_default = {
			"row": "_4qKejW_row",
			"rowControlCol": "_4qKejW_rowControlCol",
			"rowDefault": "_4qKejW_rowDefault",
			"rowInvalidDetail": "_4qKejW_rowInvalidDetail",
			"rowMeta": "_4qKejW_rowMeta",
			"rowOverrideDot": "_4qKejW_rowOverrideDot",
			"rowReset": "_4qKejW_rowReset",
			"rowSwitch": "_4qKejW_rowSwitch",
			"rowUnit": "_4qKejW_rowUnit",
			"rowWithSummary": "_4qKejW_rowWithSummary",
			"seg": "_4qKejW_seg",
			"segOption": "_4qKejW_segOption",
			"segThumb": "_4qKejW_segThumb"
		};
		// src/client/settings/Fields.tsx
		function HintMark(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
				label: props.hint,
				side: "bottom",
				maxWidth: 280,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: Section_module_css_default.info,
					"aria-label": props.hint,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconQuestionOutlineRegular, {})
					})
				})
			});
		}
		function ValueField(props) {
			const summaryId = props.summary ? props.id + "-summary" : void 0;
			const hintId = props.id + "-hint";
			const errorId = props.id + "-error";
			const labelId = props.id + "-label";
			const options = props.options;
			const selected = options ? options.findIndex((option) => option.value === props.field.text) : -1;
			const describedBy = [
				props.field.invalid ? errorId : void 0,
				summaryId,
				hintId
			].filter(Boolean).join(" ");
			const hasMeta = Boolean(props.unitHint || props.defaultHint || props.onReset);
			const labelContent = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				options || props.toggle ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					id: labelId,
					className: Section_module_css_default.rowTitle,
					children: props.label
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
					htmlFor: props.id,
					className: Section_module_css_default.rowTitle,
					children: props.label
				}),
				props.field.overridden && props.defaultHint ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: Fields_module_css_default.rowOverrideDot,
					"aria-hidden": "true"
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(HintMark, { hint: props.hint })
			] });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: props.summary ? `${Fields_module_css_default.row} ${Fields_module_css_default.rowWithSummary}` : Fields_module_css_default.row,
				children: [
					props.summary ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Section_module_css_default.rowHeading,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Section_module_css_default.rowLabel,
							children: labelContent
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							id: summaryId,
							className: Section_module_css_default.settingDesc,
							children: props.summary
						})]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Section_module_css_default.rowLabel,
						children: labelContent
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Fields_module_css_default.rowControlCol,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: props.toggle ? `${Section_module_css_default.rowControl} ${Fields_module_css_default.rowSwitch}` : Section_module_css_default.rowControl,
							children: props.toggle ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
								checked: props.field.text !== "false",
								label: props.label,
								disabled: props.disabled,
								describedBy,
								onChange: (next) => {
									props.onEdit(String(next));
								}
							}) : options ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Fields_module_css_default.seg,
								role: "radiogroup",
								"aria-labelledby": labelId,
								"aria-describedby": describedBy,
								"data-count": options.length,
								"data-index": selected < 0 ? 0 : selected,
								...props.field.invalid ? { "aria-invalid": true } : {},
								onKeyDown: (event) => {
									const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
									if (step === 0) return;
									event.preventDefault();
									const next = (Math.max(0, selected) + step + options.length) % options.length;
									props.onEdit(options[next].value);
									event.currentTarget.querySelectorAll("[role=\"radio\"]")[next]?.focus();
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Fields_module_css_default.segThumb,
									"aria-hidden": "true"
								}), options.map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									role: "radio",
									"aria-checked": option.value === props.field.text,
									tabIndex: option.value === props.field.text ? 0 : -1,
									className: Fields_module_css_default.segOption,
									disabled: props.disabled,
									onClick: () => {
										props.onEdit(option.value);
									},
									children: option.label
								}, option.value))]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								id: props.id,
								name: props.id,
								autoComplete: "off",
								placeholder: props.placeholder,
								"aria-describedby": describedBy,
								className: props.field.invalid ? Section_module_css_default.inputInvalid : Section_module_css_default.input,
								type: props.numeric === true ? "number" : "text",
								...props.numeric === true ? { inputMode: "numeric" } : {},
								...props.numeric === true && props.min !== void 0 ? { min: props.min } : {},
								...props.numeric === true && props.max !== void 0 ? { max: props.max } : {},
								...props.numeric === true && props.step !== void 0 ? { step: props.step } : {},
								...props.field.invalid ? { "aria-invalid": true } : {},
								value: props.field.text,
								disabled: props.disabled,
								onChange: (event) => {
									props.onEdit(event.target.value);
								}
							})
						}), hasMeta ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Fields_module_css_default.rowMeta,
							children: [
								props.unitHint ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Fields_module_css_default.rowUnit,
									children: props.unitHint
								}) : null,
								props.defaultHint ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Fields_module_css_default.rowDefault,
									children: props.defaultHint
								}) : null,
								props.onReset ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: Fields_module_css_default.rowReset,
									disabled: props.disabled,
									"aria-label": props.resetAriaLabel,
									onClick: props.onReset,
									children: props.resetLabel
								}) : null
							]
						}) : null]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						id: hintId,
						className: Section_module_css_default.visuallyHidden,
						children: props.hint
					}),
					props.field.invalid ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						id: errorId,
						className: Section_module_css_default.rowInvalid,
						role: "alert",
						children: props.invalidDetail ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: props.invalidLabel }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: Fields_module_css_default.rowInvalidDetail,
							children: [" — ", props.invalidDetail]
						})] }) : props.invalidLabel
					}) : null
				]
			});
		}
		// src/client/settings/Advanced.tsx
		function defaultText(field) {
			if (field === "baseURL") return DEFAULT_BASE_URL;
			if (field === "transport") return DEFAULT_TRANSPORT;
			if (field === "retryMode") return DEFAULT_RETRY_MODE;
			if (field === "retryStreamClosed") return String(true);
			return String(NUMERIC_FIELD_LIMITS[field]?.defaultValue ?? "");
		}
		function formatCompactNum(value) {
			return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, "");
		}
		function formatAdvancedUnit(field, raw, t) {
			const trimmed = raw.trim();
			if (!trimmed) return void 0;
			const n = Number(trimmed);
			if (!Number.isFinite(n) || n <= 0) return void 0;
			const unit = NUMERIC_FIELD_LIMITS[field]?.unit;
			if (unit === "minutes") {
				if (n < 60) return t("advancedUnitMinutes", { value: formatCompactNum(n) });
				if (n < 1440) return t("advancedUnitHours", { value: formatCompactNum(n / 60) });
				return t("advancedUnitDays", { value: formatCompactNum(n / 1440) });
			}
			if (unit === "ms") {
				if (n < 1e3) return void 0;
				if (n < 6e4) return t("advancedUnitSeconds", { value: formatCompactNum(n / 1e3) });
				if (n < 36e5) return t("advancedUnitMinutes", { value: formatCompactNum(n / 6e4) });
				return t("advancedUnitHours", { value: formatCompactNum(n / 36e5) });
			}
		}
		function formatAdvancedDefault(field, t, locale) {
			const raw = defaultText(field);
			if (!raw) return t("advancedDefaultEmpty");
			if (field === "retryMode") return t("advancedDefaultValue", { value: t(`retryMode_${DEFAULT_RETRY_MODE}`) });
			if (field === "retryStreamClosed") return t("advancedDefaultValue", { value: t("retryStreamClosedOn") });
			if (field === "transport") return t("advancedDefaultValue", { value: raw === "websocket" ? t("websocketLabel") : "HTTP (SSE)" });
			if (field === "baseURL") return t("advancedDefaultValue", { value: raw });
			const formatted = formatTokenCount(Number(raw), locale);
			const unit = formatAdvancedUnit(field, raw, t);
			return t("advancedDefaultValue", { value: unit ? `${formatted} (${unit})` : formatted });
		}
		function invalidDetailFor(field, retryInitialDelayMs, t, locale) {
			if (field === "proxyURL" || field === "retryMode") return void 0;
			if (field === "retryStreamClosed") return t("invalidRetryStreamClosedDetail");
			if (field === "baseURL") return t("invalidUrlDetail");
			const limit = NUMERIC_FIELD_LIMITS[field];
			if (!limit) return void 0;
			if (field === "retryMaxDelayMs") return t("invalidRetryMaxDelayDetail", {
				min: formatTokenCount(retryInitialDelayMs, locale),
				max: formatTokenCount(limit.max, locale)
			});
			if (limit.step === 1) {
				if (limit.max !== void 0 && limit.max < Number.MAX_SAFE_INTEGER) return t("invalidIntRangeDetail", {
					min: formatTokenCount(limit.min, locale),
					max: formatTokenCount(limit.max, locale)
				});
				return t("invalidIntMinDetail", { min: formatTokenCount(limit.min, locale) });
			}
			return t("invalidNumberRangeDetail", {
				min: "> 0",
				max: formatTokenCount(limit.max, locale)
			});
		}
		function ProbeRow({ label, result, t }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Advanced_module_css_default.probeRow,
				"data-ok": result.ok ? "true" : "false",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Advanced_module_css_default.probeDot,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Advanced_module_css_default.probeName,
						children: label
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Advanced_module_css_default.probeDetail,
						children: result.ok ? t("probeOk", {
							latency: result.latencyMs,
							count: result.modelCount ?? 0
						}) : t("probeFailed", { error: result.error ?? `HTTP ${result.status ?? "?"}` })
					})
				]
			});
		}
		function AdvancedSettings({ state, t, locale, disabled, saving, invalidLabel, edit, resetField, probeConnection, surface = "settings" }) {
			const [probing, setProbing] = (0, react.useState)(false);
			const [probeResult, setProbeResult] = (0, react.useState)(null);
			const [probeError, setProbeError] = (0, react.useState)(null);
			const probeEpoch = (0, react.useRef)(0);
			(0, react.useEffect)(() => {
				setProbing(false);
				setProbeResult(null);
				setProbeError(null);
				return () => {
					probeEpoch.current++;
				};
			}, [state.baseURL.text, state.proxyURL.text]);
			const advancedOverridden = STAGED_TEXT_FIELDS.some((field) => state[field].overridden);
			const canReset = STAGED_TEXT_FIELDS.some((field) => state[field].overridden || state[field].invalid);
			const connectionInvalid = state.baseURL.invalid || state.proxyURL.invalid;
			const runProbe = async () => {
				if (!probeConnection || probing || connectionInvalid) return;
				const epoch = ++probeEpoch.current;
				setProbing(true);
				setProbeResult(null);
				setProbeError(null);
				try {
					const result = await probeConnection({
						baseURL: state.baseURL.text.trim() || "https://opencode.ai/inference/go/v1",
						proxyURL: state.proxyURL.text.trim()
					});
					if (epoch !== probeEpoch.current) return;
					setProbeResult(result);
				} catch (error) {
					if (epoch !== probeEpoch.current) return;
					setProbeError(error instanceof Error ? error.message : String(error));
				} finally {
					if (epoch === probeEpoch.current) setProbing(false);
				}
			};
			const metaFor = (field, label) => {
				const fieldState = state[field];
				const matchesDefault = fieldState.text.trim() === defaultText(field);
				const liveUnit = !fieldState.invalid && !matchesDefault ? formatAdvancedUnit(field, fieldState.text, t) : void 0;
				const detail = invalidDetailFor(field, state.retryInitialDelayMs, t, locale);
				return {
					...liveUnit ? { unitHint: t("advancedUnitApprox", { value: liveUnit }) } : {},
					defaultHint: formatAdvancedDefault(field, t, locale),
					...detail ? { invalidDetail: detail } : {},
					...fieldState.overridden || fieldState.invalid ? {
						resetLabel: t("reset"),
						resetAriaLabel: t("advancedResetField", { label }),
						onReset: () => {
							resetField(field);
						}
					} : {}
				};
			};
			const numericRow = (field, id) => {
				const { min, max, step } = NUMERIC_FIELD_LIMITS[field];
				const label = t(`${field}Label`);
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
					id: "opencode-go-" + id,
					label,
					hint: t(`${field}Hint`),
					field: state[field],
					invalidLabel,
					...metaFor(field, label),
					numeric: true,
					min: field === "retryMaxDelayMs" ? state.retryInitialDelayMs : min,
					max,
					step,
					disabled: disabled || field === "retryMaxRetries" && state.retryMode.text === "always",
					onEdit: (text) => {
						edit(field, text);
					}
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
				className: surface === "page" ? Section_module_css_default.cardPage : Section_module_css_default.card,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: Section_module_css_default.cardBody,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: Section_module_css_default.hint,
							children: t("advancedSaveHint")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Section_module_css_default.rows,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Section_module_css_default.groupHead,
									children: t("groupConnection")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
									id: "opencode-go-base-url",
									label: t("baseURLLabel"),
									hint: t("baseURLHint"),
									field: state.baseURL,
									invalidLabel,
									...metaFor("baseURL", t("baseURLLabel")),
									disabled,
									onEdit: (text) => {
										edit("baseURL", text);
									}
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
									id: "opencode-go-transport",
									label: t("transportLabel"),
									hint: t("transportHint"),
									field: state.transport,
									options: [{
										value: "http",
										label: "HTTP (SSE)"
									}, {
										value: "websocket",
										label: t("websocketLabel")
									}],
									invalidLabel,
									...metaFor("transport", t("transportLabel")),
									disabled,
									onEdit: (text) => {
										edit("transport", text);
									}
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
									id: "opencode-go-proxy-url",
									label: t("proxyURLLabel"),
									hint: t("proxyURLHint"),
									placeholder: "http://127.0.0.1:7890",
									field: state.proxyURL,
									invalidLabel: t("proxyURLInvalid"),
									...metaFor("proxyURL", t("proxyURLLabel")),
									disabled,
									onEdit: (text) => {
										edit("proxyURL", text);
									}
								}),
								probeConnection ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Advanced_module_css_default.probeBox,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: Advanced_module_css_default.probeHead,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: Section_module_css_default.hint + " " + Advanced_module_css_default.probeHint,
												children: t("probeHint")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
												variant: "outline",
												size: "sm",
												disabled: probing || connectionInvalid,
												onClick: () => {
													runProbe();
												},
												children: t(probing ? "probeTesting" : "probeConnection")
											})]
										}),
										probeError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: Section_module_css_default.failedNote,
											role: "alert",
											children: t("probeFailed", { error: probeError })
										}) : null,
										probeResult ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: Advanced_module_css_default.probeResults,
											role: "status",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ProbeRow, {
												label: t("probeGoLabel"),
												result: probeResult,
												t
											})
										}) : null
									]
								}) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Section_module_css_default.groupHead,
									children: t("groupCacheTimeouts")
								}),
								numericRow("refreshMinutes", "refresh-minutes"),
								numericRow("streamIdleTimeoutMs", "stream-idle"),
								numericRow("requestPreparationTimeoutMs", "request-preparation-timeout"),
								numericRow("requestTimeoutMs", "request-timeout"),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Section_module_css_default.groupHead,
									children: t("groupRetryPolicy")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
									id: "opencode-go-retry-mode",
									label: t("retryModeLabel"),
									hint: t("retryModeHint"),
									field: state.retryMode,
									options: RETRY_MODES.map((value) => ({
										value,
										label: t(`retryMode_${value}`)
									})),
									invalidLabel,
									...metaFor("retryMode", t("retryModeLabel")),
									disabled,
									onEdit: (text) => {
										edit("retryMode", text);
									}
								}),
								numericRow("retryMaxRetries", "retry-max-retries"),
								numericRow("retryMaxDelayMs", "retry-max-delay-ms"),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
									id: "opencode-go-retry-stream-closed",
									label: t("retryStreamClosedLabel"),
									hint: t("retryStreamClosedHint"),
									field: state.retryStreamClosed,
									toggle: true,
									invalidLabel,
									...metaFor("retryStreamClosed", t("retryStreamClosedLabel")),
									disabled: disabled || state.retryMode.text === "always",
									onEdit: (text) => {
										edit("retryStreamClosed", text);
									}
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Section_module_css_default.cardActions,
							children: [advancedOverridden ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
								tone: "neutral",
								children: t("overridden")
							}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: Section_module_css_default.reset,
								disabled: disabled || saving || !canReset,
								onClick: () => {
									const resetAlwaysRetry = state.retryMode.text === "always" && (state.retryMode.overridden || state.retryMode.invalid);
									for (const field of STAGED_TEXT_FIELDS) if (state[field].overridden || state[field].invalid || (field === "retryMaxRetries" || field === "retryStreamClosed") && resetAlwaysRetry) resetField(field);
								},
								children: t("advancedResetAll")
							})]
						})
					]
				})
			});
		}
		// src/client/settings/Appearance.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/settings/Appearance.module.css", ".zmh2wG_root{flex-direction:column;gap:22px;min-width:0;display:flex}.zmh2wG_srOnly{clip-path:inset(50%);white-space:nowrap;pointer-events:none;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;top:0;left:0;overflow:hidden}.zmh2wG_group{flex-direction:column;gap:8px;min-width:0;display:flex}.zmh2wG_groupHeader{justify-content:space-between;align-items:baseline;gap:12px;padding:0 4px;display:flex}.zmh2wG_groupTitle{font-size:var(--go-fs-sm);letter-spacing:.01em;color:color-mix(in srgb, var(--go-text) 85%, var(--go-muted));font-weight:600;line-height:1.4}.zmh2wG_groupNote{font-size:var(--go-fs-2xs);color:var(--go-muted-soft);line-height:1.4}.zmh2wG_groupCard{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-card);background:var(--go-surface);flex-direction:column;min-width:0;display:flex;overflow:clip}.zmh2wG_fieldset{border:0;min-width:0;margin:0;padding:10px;position:relative}.zmh2wG_fieldRow{padding:2px 16px}.zmh2wG_switchRow{justify-content:space-between;align-items:center;gap:16px;padding:12px 16px;display:flex}.zmh2wG_switchRow+.zmh2wG_switchRow,.zmh2wG_switchRow+.zmh2wG_fieldRow,.zmh2wG_fieldRow+.zmh2wG_switchRow,.zmh2wG_fieldRow+.zmh2wG_blockField,.zmh2wG_switchRow+.zmh2wG_zone,.zmh2wG_blockField+.zmh2wG_switchRow,.zmh2wG_switchRow+.zmh2wG_blockField,.zmh2wG_switchRow+.zmh2wG_collapsedBar{border-top:1px solid var(--go-border-subtle)}.zmh2wG_rowAlert{margin:0 16px 10px}.zmh2wG_zone{flex-direction:column;transition:opacity .16s;display:flex}.zmh2wG_zone[data-inactive=true]{opacity:.5}.zmh2wG_blockField{border:0;flex-direction:column;gap:10px;min-width:0;margin:0;padding:13px 16px;display:flex;position:relative}.zmh2wG_blockLegendRow{justify-content:space-between;align-items:center;gap:12px;width:100%;padding:0;display:flex}.zmh2wG_panelLegend{padding:0}.zmh2wG_blockDesc{margin-top:-7px}.zmh2wG_modeSeg{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);flex:none;gap:2px;padding:2px;display:inline-flex}.zmh2wG_modeSegBtn{border-radius:calc(var(--go-radius-control) - 2px);color:var(--go-muted);font:inherit;font-size:var(--go-fs-2xs);white-space:nowrap;cursor:pointer;background:0 0;border:0;padding:3px 9px;font-weight:500;line-height:1.35;transition:color .12s,background .12s,box-shadow .12s}.zmh2wG_modeSegBtn:hover:not([data-active=true]){color:var(--go-text)}.zmh2wG_modeSegBtn[data-active=true]{background:var(--go-surface-elevated);color:var(--go-text);box-shadow:var(--go-tile-shadow);font-weight:600}.zmh2wG_modeSegBtn[data-active=true][data-tone=alert]{color:var(--go-warning);background:color-mix(in srgb, var(--go-warning) 12%, var(--go-surface-elevated))}.zmh2wG_modeSegBtn:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}.zmh2wG_themeGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;display:grid}.zmh2wG_pickCard{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-option);background:var(--go-surface-sunken);cursor:pointer;opacity:.72;flex-direction:column;gap:4px;min-width:0;padding:10px 12px;transition:opacity .14s,border-color .14s,background .14s;display:flex;position:relative}.zmh2wG_pickCard:hover:not([data-disabled=true]){opacity:.96;border-color:var(--go-border-elevated)}.zmh2wG_pickCard[data-selected=true]{opacity:1;border-color:color-mix(in srgb, var(--go-accent) 42%, var(--go-border));background:color-mix(in srgb, var(--go-accent) 8%, var(--go-surface-2))}.zmh2wG_pickCard:has(:focus-visible){outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.zmh2wG_pickCard[data-disabled=true]{opacity:.45;cursor:default}.zmh2wG_themeTop{justify-content:space-between;align-items:center;gap:8px;display:flex}.zmh2wG_themeTitle{font-family:var(--go-display-font);font-size:var(--go-fs-xs);color:var(--go-text);text-overflow:ellipsis;white-space:nowrap;min-width:0;font-weight:600;line-height:1.4;overflow:hidden}.zmh2wG_themeSwatches{opacity:.55;flex:none;align-items:center;gap:4px;display:inline-flex}.zmh2wG_pickCard[data-selected=true] .zmh2wG_themeSwatches{opacity:1}.zmh2wG_themeSwatches i{border-radius:999px;width:6px;height:6px}.zmh2wG_swatchAccent{background:var(--go-accent)}.zmh2wG_swatchSuccess{background:var(--go-success)}.zmh2wG_swatchWarn{background:var(--go-warning)}.zmh2wG_themeSub{font-size:var(--go-fs-2xs);color:var(--go-muted);line-height:1.35}.zmh2wG_themeSampleRow{font-family:var(--go-font);font-size:var(--go-fs-2xs);color:var(--go-muted-soft);justify-content:space-between;align-items:center;gap:8px;margin-top:2px;display:flex}.zmh2wG_themeSampleText{font-variant-numeric:tabular-nums;white-space:nowrap}.zmh2wG_themeSampleTrack{background:var(--go-track);border-radius:999px;flex:1;min-width:24px;max-width:88px;height:3px;overflow:hidden}.zmh2wG_themeSampleTrack i{border-radius:inherit;background:var(--go-accent);width:42%;height:100%;display:block}.zmh2wG_previewStage{background-color:var(--go-surface-sunken);background-image:radial-gradient(color-mix(in srgb, var(--go-text) 7%, transparent) 1px, transparent 1px);min-height:156px;color:var(--go-text);background-size:14px 14px;justify-content:center;align-items:center;padding:18px 16px;display:flex}.zmh2wG_appearanceSample{box-sizing:border-box;pointer-events:none;max-width:100%;overflow:hidden}.zmh2wG_pillTray,.zmh2wG_panelTray{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-option);background:var(--go-surface-sunken);flex-direction:column;min-width:0;display:flex;overflow:clip}.zmh2wG_pillStage{background-color:var(--go-surface-sunken);background-image:radial-gradient(color-mix(in srgb, var(--go-text) 7%, transparent) 1px, transparent 1px);color:var(--go-text);background-size:14px 14px;flex-direction:column;gap:12px;padding:12px 14px 16px;display:flex}.zmh2wG_stageBar{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;display:flex}.zmh2wG_stageReadout{border:1px solid var(--go-border-subtle);background:color-mix(in srgb, var(--go-surface) 82%, transparent);color:var(--go-muted);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;border-radius:999px;align-items:center;gap:5px;padding:2px 8px;line-height:1.4;display:inline-flex}.zmh2wG_stageReadout[data-tone=alert]{border-color:color-mix(in srgb, var(--go-warning) 36%, var(--go-border-subtle));background:color-mix(in srgb, var(--go-warning) 10%, var(--go-surface));color:var(--go-warning)}.zmh2wG_stageReadoutDot{background:var(--go-success);border-radius:999px;width:5px;height:5px}.zmh2wG_stageReadout[data-tone=alert] .zmh2wG_stageReadoutDot{background:var(--go-warning)}.zmh2wG_composerMock{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);width:100%;max-width:520px;box-shadow:var(--go-card-shadow);box-sizing:border-box;flex-direction:column;gap:8px;margin:0 auto;padding:10px 10px 8px 12px;display:flex}.zmh2wG_composerPrompt{color:var(--go-muted-soft);font-size:var(--go-fs-xs);user-select:none;line-height:1.4}.zmh2wG_composerFoot{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;min-width:0;display:flex}.zmh2wG_composerLeft{align-items:center;gap:6px;min-width:0;display:inline-flex}.zmh2wG_composerModelChip{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-small);background:var(--go-surface-sunken);color:var(--go-muted);font-size:var(--go-fs-2xs);white-space:nowrap;user-select:none;padding:3px 8px;line-height:1.3}.zmh2wG_composerRight{align-items:center;gap:8px;min-width:0;max-width:100%;margin-left:auto;display:inline-flex}.zmh2wG_composerSend{border-radius:var(--go-radius-small);background:color-mix(in srgb, var(--go-text) 85%, transparent);width:24px;height:24px;color:var(--go-bg);user-select:none;flex:none;place-items:center;font-size:12px;font-weight:700;line-height:1;display:inline-grid}.zmh2wG_pillChipTrack{border-top:1px solid var(--go-border-subtle);background:color-mix(in srgb, var(--go-surface-sunken) 70%, var(--go-bg));grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;padding:5px;display:grid}.zmh2wG_pillChip{border-radius:calc(var(--go-radius-option) - 2px);min-width:0;color:var(--go-muted);font-size:var(--go-fs-xs);text-align:center;cursor:pointer;background:0 0;border:1px solid #0000;justify-content:center;align-items:center;gap:6px;padding:7px 8px;font-weight:500;line-height:1.25;transition:border-color .12s,background .12s,color .12s,box-shadow .12s;display:flex;position:relative}.zmh2wG_pillChip>span:last-child{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.zmh2wG_pillGlyph{opacity:.72;flex:none;place-items:center;height:14px;display:inline-grid}.zmh2wG_pillChip[data-selected=true] .zmh2wG_pillGlyph{opacity:1}.zmh2wG_pillGlyph svg{width:auto;height:13px;display:block}.zmh2wG_pillGlyphDot{background:var(--go-success);border-radius:999px;width:7px;height:7px;display:block}.zmh2wG_pillGlyphFill{border:1px solid var(--go-border-strong);border-radius:3px;width:15px;height:10px;display:inline-flex;overflow:hidden}.zmh2wG_pillGlyphFill i{background:color-mix(in srgb, var(--go-accent) 55%, transparent);width:48%;height:100%;display:block}.zmh2wG_pillGlyphBars{flex-direction:column;gap:2.5px;width:13px;display:inline-flex}.zmh2wG_pillGlyphBars i{background:var(--go-accent);border-radius:99px;width:68%;height:2.5px;display:block}.zmh2wG_pillGlyphBars i:last-child{background:var(--go-success);width:100%}.zmh2wG_pillChip:hover:not([data-disabled=true]):not([data-selected=true]){color:var(--go-text);background:color-mix(in srgb, var(--go-surface-elevated) 42%, transparent)}.zmh2wG_pillChip[data-selected=true]{color:var(--go-text);border-color:var(--go-border-subtle);background:var(--go-surface-elevated);box-shadow:var(--go-tile-shadow);font-weight:600}.zmh2wG_pillChip:has(:focus-visible){outline:var(--go-focus-width) solid var(--go-accent);outline-offset:-1px}.zmh2wG_pillChip[data-disabled=true]{opacity:.45;cursor:default}.zmh2wG_panelChipTrack{border-top:1px solid var(--go-border-subtle);background:color-mix(in srgb, var(--go-surface-sunken) 70%, var(--go-bg));grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:5px;display:grid}.zmh2wG_panelChip{border-radius:calc(var(--go-radius-option) - 2px);min-width:0;color:var(--go-muted);cursor:pointer;background:0 0;border:1px solid #0000;flex-direction:column;gap:2px;padding:7px 10px;transition:border-color .12s,background .12s,color .12s,box-shadow .12s;display:flex;position:relative}.zmh2wG_panelChip:hover:not([data-disabled=true]):not([data-selected=true]){color:var(--go-text);background:color-mix(in srgb, var(--go-surface-elevated) 42%, transparent)}.zmh2wG_panelChip[data-selected=true]{border-color:var(--go-border-subtle);background:var(--go-surface-elevated);box-shadow:var(--go-tile-shadow)}.zmh2wG_panelChip:has(:focus-visible){outline:var(--go-focus-width) solid var(--go-accent);outline-offset:-1px}.zmh2wG_panelChip[data-disabled=true]{opacity:.45;cursor:default}.zmh2wG_panelChipName{font-size:var(--go-fs-xs);color:var(--go-muted);font-weight:600;line-height:1.3}.zmh2wG_panelChip[data-selected=true] .zmh2wG_panelChipName{color:var(--go-text)}.zmh2wG_panelChipTag{font-size:var(--go-fs-2xs);color:var(--go-muted);text-overflow:ellipsis;white-space:nowrap;line-height:1.35;overflow:hidden}.zmh2wG_panelPreviewWrap{justify-content:center;align-items:flex-start;width:100%;max-width:440px;display:flex}.zmh2wG_panelStylePreview{border:1px solid var(--go-border);border-radius:var(--go-radius-option);background:var(--go-surface);min-width:0;color:var(--go-text);font-family:var(--go-font);box-shadow:var(--go-card-shadow);z-index:1;flex-direction:column;flex:0 256px;font-size:10px;line-height:1.3;display:flex;position:relative;overflow:clip}.zmh2wG_panelStylePreview[data-style=tonal]{border-color:var(--go-border-subtle);border-radius:var(--go-radius-card);background:var(--go-surface-panel)}.zmh2wG_panelStyleHead{border-bottom:1px solid var(--go-border-subtle);justify-content:space-between;align-items:center;gap:8px;padding:7px 11px;display:flex}.zmh2wG_panelStylePreview[data-style=tonal] .zmh2wG_panelStyleHead{border-bottom:0;padding:8px 11px 6px}.zmh2wG_panelStylePreview[data-style=segmented] .zmh2wG_panelStyleHead{background:var(--go-surface-sunken)}.zmh2wG_panelStyleTitle{color:var(--go-text);text-overflow:ellipsis;white-space:nowrap;font-size:10.5px;font-weight:600;overflow:hidden}.zmh2wG_panelStyleChip{border:1px solid var(--go-border-subtle);background:var(--go-surface-sunken);color:var(--go-text);border-radius:999px;flex:none;align-items:center;gap:4px;padding:2px 6px;font-size:9px;display:inline-flex}.zmh2wG_panelChipCaret{color:var(--go-muted);font-size:8px;font-style:normal}.zmh2wG_panelStylePreview[data-style=tonal] .zmh2wG_panelStyleChip{background:var(--go-surface-elevated);border-color:#0000;border-radius:4px}.zmh2wG_panelStylePreview[data-style=segmented] .zmh2wG_panelStyleChip{background:0 0;border-color:#0000;padding-inline:2px}.zmh2wG_panelStyleChip i{background:var(--go-success);border-radius:999px;width:5px;height:5px}.zmh2wG_panelStylePreview[data-style=segmented] .zmh2wG_panelStyleChip i{background:var(--go-accent)}.zmh2wG_panelStyleBody{flex-direction:column;padding:2px 11px 4px;display:flex}.zmh2wG_panelStylePreview[data-style=tonal] .zmh2wG_panelStyleBody{border-radius:var(--go-radius-small);background:var(--go-surface-elevated);box-shadow:inset 0 0 0 1px var(--go-border-subtle);margin:0 8px 6px;padding:0 9px}.zmh2wG_panelStylePreview[data-style=segmented] .zmh2wG_panelStyleBody{gap:7px;padding:8px 11px 9px}.zmh2wG_panelStyleRow{flex-direction:column;gap:4px;padding:5px 0;display:flex}.zmh2wG_panelStylePreview[data-style=precision] .zmh2wG_panelStyleRow+.zmh2wG_panelStyleRow,.zmh2wG_panelStylePreview[data-style=tonal] .zmh2wG_panelStyleRow+.zmh2wG_panelStyleRow{border-top:1px solid var(--go-border-subtle)}.zmh2wG_panelStylePreview[data-style=segmented] .zmh2wG_panelStyleRow{padding:0}.zmh2wG_panelStyleMeta{justify-content:space-between;align-items:baseline;gap:6px;display:flex}.zmh2wG_panelStyleLabel{min-width:0;color:var(--go-text);align-items:center;gap:4px;font-size:9.5px;font-weight:500;display:inline-flex}.zmh2wG_panelStyleReset{color:var(--go-muted-soft);font-size:8.5px;font-weight:400}.zmh2wG_panelStyleLabel i{background:color-mix(in srgb, var(--go-accent) 82%, var(--go-surface));border-radius:999px;width:5px;height:5px}.zmh2wG_panelStyleLabel i[data-tier=weekly]{background:color-mix(in srgb, var(--go-success) 78%, var(--go-surface))}.zmh2wG_panelStyleLabel i[data-tier=monthly]{background:color-mix(in srgb, var(--go-quota-monthly) 78%, var(--go-surface))}.zmh2wG_panelStyleMeta b{font-family:var(--go-font);font-variant-numeric:tabular-nums;color:var(--go-text);font-size:10px;font-weight:600}.zmh2wG_panelStylePreview[data-style=segmented] .zmh2wG_panelStyleMeta b{font-family:var(--go-number-font)}.zmh2wG_panelStyleTrack{background:var(--go-track);border-radius:999px;height:4px;display:block;position:relative;overflow:hidden}.zmh2wG_panelStylePreview[data-style=precision] .zmh2wG_panelStyleTrack:after{content:\"\";background-image:linear-gradient(to right, transparent calc(25% - .5px), color-mix(in srgb, var(--go-text) 16%, transparent) 25%, transparent calc(25% + .5px)), linear-gradient(to right, transparent calc(50% - .5px), color-mix(in srgb, var(--go-text) 16%, transparent) 50%, transparent calc(50% + .5px)), linear-gradient(to right, transparent calc(75% - .5px), color-mix(in srgb, var(--go-text) 16%, transparent) 75%, transparent calc(75% + .5px));position:absolute;inset:0}.zmh2wG_panelStyleTrack i{border-radius:inherit;background:var(--go-accent);height:100%;display:block}.zmh2wG_panelStyleTrack i[data-tier=rolling]{background:color-mix(in srgb, var(--go-text) 72%, var(--go-accent))}.zmh2wG_panelStyleTrack i[data-tier=monthly]{background:color-mix(in srgb, var(--go-muted) 78%, var(--go-accent))}.zmh2wG_panelStylePreview[data-style=tonal] .zmh2wG_panelStyleTrack i[data-tier=rolling]{background:color-mix(in srgb, var(--go-accent) 82%, var(--go-surface))}.zmh2wG_panelStylePreview[data-style=tonal] .zmh2wG_panelStyleTrack i[data-tier=weekly]{background:color-mix(in srgb, var(--go-success) 78%, var(--go-surface))}.zmh2wG_panelStylePreview[data-style=tonal] .zmh2wG_panelStyleTrack i[data-tier=monthly]{background:color-mix(in srgb, var(--go-quota-monthly) 78%, var(--go-surface))}.zmh2wG_panelStyleSegs{grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;gap:2px;height:5px;display:grid}.zmh2wG_panelStyleSegs i{background:var(--go-track);border-radius:1px;display:block}.zmh2wG_panelStyleSegs i[data-active=true]{background:var(--go-accent)}.zmh2wG_panelStyleFoot{border-top:1px solid var(--go-border-subtle);background:color-mix(in srgb, var(--go-surface-elevated) 44%, transparent);color:var(--go-muted);justify-content:space-between;align-items:center;gap:8px;padding:6px 11px;font-size:8.5px;display:flex}.zmh2wG_panelStylePreview[data-style=tonal] .zmh2wG_panelStyleFoot{background:0 0;border-top:0;padding:2px 8px 8px}.zmh2wG_panelStylePreview[data-style=segmented] .zmh2wG_panelStyleFoot{background:var(--go-surface-sunken)}.zmh2wG_panelFootBtn{color:var(--go-text);font-weight:500}.zmh2wG_panelStylePreview[data-style=tonal] .zmh2wG_panelFootBtn{border-radius:var(--go-radius-small);background:var(--go-surface-elevated);box-shadow:inset 0 0 0 1px var(--go-border-subtle);padding:2px 6px}.zmh2wG_panelFootRight{font-variant-numeric:tabular-nums;align-items:center;gap:6px;display:inline-flex}.zmh2wG_panelFootTime{color:var(--go-muted-soft)}.zmh2wG_panelFootRefresh{color:var(--go-text);font-weight:500}.zmh2wG_panelStylePreview[data-style=tonal] .zmh2wG_panelFootRefresh{border-radius:var(--go-radius-small);background:var(--go-accent-soft);color:var(--go-accent);padding:2px 6px}.zmh2wG_panelStylePreview[data-style=segmented] .zmh2wG_panelFootRefresh{color:var(--go-accent)}.zmh2wG_panelStyleMiniPop{z-index:2;border:1px solid var(--go-border-elevated);border-radius:var(--go-radius-option);background:var(--go-surface-elevated);width:158px;color:var(--go-text);box-shadow:var(--go-shadow), var(--go-card-shadow);flex-direction:column;flex:none;margin-top:26px;margin-left:-24px;display:flex;position:relative;overflow:hidden}.zmh2wG_panelStyleMiniPop[data-style=tonal]{border-color:var(--go-border-subtle);border-radius:var(--go-radius-card);background:var(--go-surface-panel)}.zmh2wG_panelStyleMiniPop[data-style=segmented]{border-color:var(--go-border);background:var(--go-surface)}.zmh2wG_miniPopHead{border-bottom:1px solid var(--go-border-subtle);color:var(--go-muted);justify-content:space-between;align-items:center;gap:6px;padding:5px 8px;font-size:8.5px;display:flex}.zmh2wG_panelStyleMiniPop[data-style=tonal] .zmh2wG_miniPopHead{border-bottom:0;padding:6px 8px 3px}.zmh2wG_panelStyleMiniPop[data-style=segmented] .zmh2wG_miniPopHead{background:var(--go-surface-sunken)}.zmh2wG_miniPopHead small{font-variant-numeric:tabular-nums;opacity:.8;font-size:8.5px}.zmh2wG_miniPopList{flex-direction:column;gap:2px;padding:4px;display:flex}.zmh2wG_panelStyleMiniPop[data-style=tonal] .zmh2wG_miniPopList{gap:4px;padding:3px 5px 5px}.zmh2wG_panelStyleMiniPop[data-style=segmented] .zmh2wG_miniPopList{gap:0;padding:0}.zmh2wG_miniPopRow{border-radius:5px;align-items:center;gap:6px;padding:5px 6px;display:flex;position:relative}.zmh2wG_panelStyleMiniPop[data-style=tonal] .zmh2wG_miniPopRow{background:var(--go-surface-elevated);box-shadow:inset 0 0 0 1px var(--go-border-subtle);border-radius:6px}.zmh2wG_panelStyleMiniPop[data-style=segmented] .zmh2wG_miniPopRow{border-radius:0;padding:6px 8px}.zmh2wG_panelStyleMiniPop[data-style=segmented] .zmh2wG_miniPopRow+.zmh2wG_miniPopRow{border-top:1px solid var(--go-border-subtle)}.zmh2wG_miniPopRow[data-selected=true]{background:color-mix(in srgb, var(--go-accent) 12%, transparent)}.zmh2wG_panelStyleMiniPop[data-style=precision] .zmh2wG_miniPopRow[data-selected=true]:before{content:\"\";background:var(--go-accent);border-radius:99px;width:2px;position:absolute;top:5px;bottom:5px;left:0}.zmh2wG_panelStyleMiniPop[data-style=tonal] .zmh2wG_miniPopRow[data-selected=true]{background:var(--go-accent-soft);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--go-accent) 36%, transparent)}.zmh2wG_panelStyleMiniPop[data-style=segmented] .zmh2wG_miniPopRow[data-selected=true]{background:var(--go-accent-soft)}.zmh2wG_miniPopAvatar{background:color-mix(in srgb, var(--go-accent) 18%, var(--go-surface-2));width:17px;height:17px;color:var(--go-accent);border-radius:999px;flex:none;place-items:center;font-size:8.5px;font-weight:700;display:grid}.zmh2wG_miniPopDot{background:var(--go-success);border-radius:999px;flex:none;width:5px;height:5px}.zmh2wG_panelStyleMiniPop[data-style=segmented] .zmh2wG_miniPopDot{background:var(--go-muted);opacity:.45}.zmh2wG_panelStyleMiniPop[data-style=segmented] .zmh2wG_miniPopDot[data-selected=true]{background:var(--go-accent);opacity:1}.zmh2wG_miniPopMain{flex-direction:column;flex:1;gap:2px;min-width:0;display:flex}.zmh2wG_miniPopName{color:var(--go-text);text-overflow:ellipsis;white-space:nowrap;font-size:9px;font-weight:600;line-height:1.15;overflow:hidden}.zmh2wG_miniPopMeta{color:var(--go-muted);font-variant-numeric:tabular-nums;white-space:nowrap;font-size:8px;line-height:1.15}.zmh2wG_panelStyleMiniPop[data-style=segmented] .zmh2wG_miniPopMeta{font-family:var(--go-number-font)}.zmh2wG_miniPopBars{align-items:center;gap:4px;display:flex}.zmh2wG_miniPopBar{background:var(--go-track);border-radius:99px;width:24px;height:2.5px;display:block;overflow:hidden}.zmh2wG_miniPopBar i{border-radius:inherit;background:var(--go-accent);height:100%;display:block}.zmh2wG_miniPopBar[data-role=weekly] i{background:var(--go-success)}.zmh2wG_miniPopCheck{color:var(--go-accent);flex:none;font-size:9.5px;font-weight:700;line-height:1}.zmh2wG_miniPopCheck em{background:var(--go-accent);width:13px;height:13px;color:var(--go-on-accent);border-radius:999px;place-items:center;font-size:8px;font-style:normal;display:grid}.zmh2wG_quotaStyleGrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;display:grid}.zmh2wG_choiceTop{justify-content:space-between;align-items:center;gap:8px;display:flex}.zmh2wG_choiceName{font-size:var(--go-fs-xs);color:var(--go-text);font-weight:600;line-height:1.35}.zmh2wG_choiceCheck{border:1px solid var(--go-border);width:15px;height:15px;color:var(--go-on-accent);border-radius:999px;flex:none;place-items:center;transition:background .12s,border-color .12s;display:grid}.zmh2wG_choiceCheck[data-selected=true]{border-color:var(--go-accent);background:var(--go-accent)}.zmh2wG_choiceCheck svg{width:10px;height:10px}.zmh2wG_quotaChrome{opacity:.42;align-items:center;gap:5px;margin-top:2px;display:flex}.zmh2wG_quotaChrome i{background:var(--go-muted);border-radius:99px;width:16px;height:3px;display:block}.zmh2wG_quotaChrome i:last-child{background:var(--go-border-strong);width:32px}.zmh2wG_choiceSub{font-size:var(--go-fs-2xs);color:var(--go-muted);line-height:1.35}.zmh2wG_quotaStylePreview{box-sizing:border-box;border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-small);background:var(--go-surface);width:100%;min-height:112px;color:var(--go-text);font-family:var(--go-font);pointer-events:none;flex-direction:column;flex:auto;gap:6px;padding:9px;font-size:9px;line-height:1.3;display:flex}.zmh2wG_pickCard[data-selected=true] .zmh2wG_quotaStylePreview{border-color:var(--go-border)}.zmh2wG_quotaStylePreviewHead{justify-content:space-between;align-items:center;gap:6px;font-size:9px;font-weight:600;display:flex}.zmh2wG_quotaStyleBrand{align-items:center;gap:4px;min-width:0;display:inline-flex}.zmh2wG_quotaStyleLogo{color:var(--go-accent);flex:none}.zmh2wG_quotaStyleAccount{color:var(--go-muted-soft);flex:none;font-size:8px;font-weight:400}.zmh2wG_quotaStyleTabs{border:1px solid var(--go-border-subtle);background:var(--go-surface-sunken);border-radius:4px;gap:2px;padding:2px;display:flex}.zmh2wG_quotaStyleTabs span{color:var(--go-muted);text-align:center;border-radius:3px;flex:1;padding:2px 4px}.zmh2wG_quotaStyleTabs span[data-active=true]{background:var(--go-surface-3);color:var(--go-text);box-shadow:var(--go-tile-shadow);font-weight:600}.zmh2wG_quotaStyleCompactRows i{border-radius:inherit;background:var(--go-accent);height:100%;display:block}.zmh2wG_quotaStyleCompactRows i[data-tier=weekly]{background:var(--go-success)}.zmh2wG_quotaStyleCompactRows i[data-tier=monthly]{background:var(--go-quota-monthly,var(--go-accent-2))}.zmh2wG_quotaStyleForecast{border:1px solid color-mix(in srgb, var(--go-success) 26%, var(--go-border));background:color-mix(in srgb, var(--go-success) 9%, var(--go-surface-sunken));color:var(--go-success);border-radius:4px;justify-content:space-between;align-items:center;gap:6px;margin-top:auto;padding:4px 6px;display:flex}.zmh2wG_quotaStyleForecastText{font-variant-numeric:tabular-nums;white-space:nowrap;font-size:8.5px;font-weight:600}.zmh2wG_quotaStyleForecast svg{flex:none;width:26px;height:10px;display:block}.zmh2wG_quotaStyleGauge{flex:auto;grid-template-columns:42px minmax(0,1fr);align-items:center;gap:8px;display:grid}.zmh2wG_quotaStyleRing{width:42px;height:42px;color:var(--go-text);place-items:center;display:grid;position:relative}.zmh2wG_quotaStyleRing svg{width:100%;height:100%;display:block;transform:rotate(-90deg)}.zmh2wG_quotaStyleRingTrack{fill:none;stroke:var(--go-track);stroke-width:3.5px}.zmh2wG_quotaStyleRingArc{fill:none;stroke:var(--go-quota-monthly,var(--go-accent-2));stroke-width:3.5px;stroke-linecap:round}.zmh2wG_quotaStyleRing>span{font-family:var(--go-number-font);font-size:9px;font-weight:600;position:absolute}.zmh2wG_quotaStyleCycle{color:var(--go-muted-soft);margin-top:1px;font-size:8px;display:block}.zmh2wG_quotaStyleBottomNav{border-top:1px solid var(--go-border-subtle);grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin-top:auto;padding-top:5px;display:grid}.zmh2wG_quotaStyleBottomNav span{background:var(--go-surface-2);color:var(--go-muted);text-align:center;border-radius:3px;padding:2px 4px;font-size:8.5px}.zmh2wG_quotaStyleBottomNav span[data-active=true]{background:var(--go-accent-soft);color:var(--go-accent);font-weight:600}.zmh2wG_quotaStyleQuickNav{border:1px solid var(--go-border-subtle);background:var(--go-surface-sunken);border-radius:4px;gap:2px;padding:2px;display:inline-flex}.zmh2wG_quotaStyleQuickNav span{width:12px;height:12px;color:var(--go-muted);border-radius:2.5px;place-items:center;display:grid}.zmh2wG_quotaStyleQuickNav span[data-active=true]{background:var(--go-surface-3);color:var(--go-accent)}.zmh2wG_quotaStyleQuickNav svg{width:9px;height:9px}.zmh2wG_quotaStyleCompactRows{flex-direction:column;gap:5px;display:flex}.zmh2wG_quotaStyleCompactRows[data-centered=true]{flex:auto;justify-content:center}.zmh2wG_quotaStyleCompactRows>span:not(.zmh2wG_quotaStyleCycle){grid-template-columns:minmax(16px,auto) minmax(0,1fr) 24px;align-items:center;gap:4px;display:grid}.zmh2wG_quotaStyleCompactRows small{color:var(--go-muted);font-size:8px}.zmh2wG_quotaStyleCompactRows>span:not(.zmh2wG_quotaStyleCycle)>span{background:var(--go-track);border-radius:99px;height:4px;overflow:hidden}.zmh2wG_quotaStyleCompactRows b{text-align:right;font-family:var(--go-number-font);color:var(--go-muted);font-size:8px;font-weight:500}.zmh2wG_collapsedBar{background:var(--go-surface-sunken);justify-content:space-between;align-items:center;gap:12px;padding:10px 16px;display:flex}.zmh2wG_collapsedText{font-size:var(--go-fs-2xs);color:var(--go-muted);line-height:1.4}.zmh2wG_textLink,.zmh2wG_textLinkAccent{font:inherit;font-size:var(--go-fs-2xs);cursor:pointer;background:0 0;border:0;flex:none;padding:0;font-weight:500;line-height:1.4}.zmh2wG_textLink{color:var(--go-muted)}.zmh2wG_textLink:hover{color:var(--go-text)}.zmh2wG_textLinkAccent{color:var(--go-accent)}.zmh2wG_textLinkAccent:hover{text-decoration:underline}.zmh2wG_textLink:focus-visible,.zmh2wG_textLinkAccent:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.zmh2wG_footer{justify-content:flex-end;padding:0 2px;display:flex}@container (width<=560px){.zmh2wG_pillChipTrack{flex-wrap:wrap;display:flex}.zmh2wG_pillChip{flex:112px}.zmh2wG_panelChipTrack{grid-template-columns:minmax(0,1fr)}.zmh2wG_panelPreviewWrap{flex-direction:column;align-items:center;gap:8px}.zmh2wG_panelStylePreview{width:100%;max-width:268px}.zmh2wG_panelStyleMiniPop{width:100%;max-width:268px;margin-top:0;margin-left:0}.zmh2wG_quotaStyleGrid{grid-template-columns:minmax(0,1fr)}}@container (width<=420px){.zmh2wG_themeGrid{grid-template-columns:minmax(0,1fr)}.zmh2wG_composerModelChip{display:none}}@media (prefers-reduced-motion:reduce){.zmh2wG_zone,.zmh2wG_modeSegBtn,.zmh2wG_pickCard,.zmh2wG_pillChip,.zmh2wG_panelChip,.zmh2wG_choiceCheck{transition:none}}");
		var Appearance_module_css_default = {
			"appearanceSample": "zmh2wG_appearanceSample",
			"blockDesc": "zmh2wG_blockDesc",
			"blockField": "zmh2wG_blockField",
			"blockLegendRow": "zmh2wG_blockLegendRow",
			"choiceCheck": "zmh2wG_choiceCheck",
			"choiceName": "zmh2wG_choiceName",
			"choiceSub": "zmh2wG_choiceSub",
			"choiceTop": "zmh2wG_choiceTop",
			"collapsedBar": "zmh2wG_collapsedBar",
			"collapsedText": "zmh2wG_collapsedText",
			"composerFoot": "zmh2wG_composerFoot",
			"composerLeft": "zmh2wG_composerLeft",
			"composerMock": "zmh2wG_composerMock",
			"composerModelChip": "zmh2wG_composerModelChip",
			"composerPrompt": "zmh2wG_composerPrompt",
			"composerRight": "zmh2wG_composerRight",
			"composerSend": "zmh2wG_composerSend",
			"fieldRow": "zmh2wG_fieldRow",
			"fieldset": "zmh2wG_fieldset",
			"footer": "zmh2wG_footer",
			"group": "zmh2wG_group",
			"groupCard": "zmh2wG_groupCard",
			"groupHeader": "zmh2wG_groupHeader",
			"groupNote": "zmh2wG_groupNote",
			"groupTitle": "zmh2wG_groupTitle",
			"miniPopAvatar": "zmh2wG_miniPopAvatar",
			"miniPopBar": "zmh2wG_miniPopBar",
			"miniPopBars": "zmh2wG_miniPopBars",
			"miniPopCheck": "zmh2wG_miniPopCheck",
			"miniPopDot": "zmh2wG_miniPopDot",
			"miniPopHead": "zmh2wG_miniPopHead",
			"miniPopList": "zmh2wG_miniPopList",
			"miniPopMain": "zmh2wG_miniPopMain",
			"miniPopMeta": "zmh2wG_miniPopMeta",
			"miniPopName": "zmh2wG_miniPopName",
			"miniPopRow": "zmh2wG_miniPopRow",
			"modeSeg": "zmh2wG_modeSeg",
			"modeSegBtn": "zmh2wG_modeSegBtn",
			"panelChip": "zmh2wG_panelChip",
			"panelChipCaret": "zmh2wG_panelChipCaret",
			"panelChipName": "zmh2wG_panelChipName",
			"panelChipTag": "zmh2wG_panelChipTag",
			"panelChipTrack": "zmh2wG_panelChipTrack",
			"panelFootBtn": "zmh2wG_panelFootBtn",
			"panelFootRefresh": "zmh2wG_panelFootRefresh",
			"panelFootRight": "zmh2wG_panelFootRight",
			"panelFootTime": "zmh2wG_panelFootTime",
			"panelLegend": "zmh2wG_panelLegend",
			"panelPreviewWrap": "zmh2wG_panelPreviewWrap",
			"panelStyleBody": "zmh2wG_panelStyleBody",
			"panelStyleChip": "zmh2wG_panelStyleChip",
			"panelStyleFoot": "zmh2wG_panelStyleFoot",
			"panelStyleHead": "zmh2wG_panelStyleHead",
			"panelStyleLabel": "zmh2wG_panelStyleLabel",
			"panelStyleMeta": "zmh2wG_panelStyleMeta",
			"panelStyleMiniPop": "zmh2wG_panelStyleMiniPop",
			"panelStylePreview": "zmh2wG_panelStylePreview",
			"panelStyleReset": "zmh2wG_panelStyleReset",
			"panelStyleRow": "zmh2wG_panelStyleRow",
			"panelStyleSegs": "zmh2wG_panelStyleSegs",
			"panelStyleTitle": "zmh2wG_panelStyleTitle",
			"panelStyleTrack": "zmh2wG_panelStyleTrack",
			"panelTray": "zmh2wG_panelTray",
			"pickCard": "zmh2wG_pickCard",
			"pillChip": "zmh2wG_pillChip",
			"pillChipTrack": "zmh2wG_pillChipTrack",
			"pillGlyph": "zmh2wG_pillGlyph",
			"pillGlyphBars": "zmh2wG_pillGlyphBars",
			"pillGlyphDot": "zmh2wG_pillGlyphDot",
			"pillGlyphFill": "zmh2wG_pillGlyphFill",
			"pillStage": "zmh2wG_pillStage",
			"pillTray": "zmh2wG_pillTray",
			"previewStage": "zmh2wG_previewStage",
			"quotaChrome": "zmh2wG_quotaChrome",
			"quotaStyleAccount": "zmh2wG_quotaStyleAccount",
			"quotaStyleBottomNav": "zmh2wG_quotaStyleBottomNav",
			"quotaStyleBrand": "zmh2wG_quotaStyleBrand",
			"quotaStyleCompactRows": "zmh2wG_quotaStyleCompactRows",
			"quotaStyleCycle": "zmh2wG_quotaStyleCycle",
			"quotaStyleForecast": "zmh2wG_quotaStyleForecast",
			"quotaStyleForecastText": "zmh2wG_quotaStyleForecastText",
			"quotaStyleGauge": "zmh2wG_quotaStyleGauge",
			"quotaStyleGrid": "zmh2wG_quotaStyleGrid",
			"quotaStyleLogo": "zmh2wG_quotaStyleLogo",
			"quotaStylePreview": "zmh2wG_quotaStylePreview",
			"quotaStylePreviewHead": "zmh2wG_quotaStylePreviewHead",
			"quotaStyleQuickNav": "zmh2wG_quotaStyleQuickNav",
			"quotaStyleRing": "zmh2wG_quotaStyleRing",
			"quotaStyleRingArc": "zmh2wG_quotaStyleRingArc",
			"quotaStyleRingTrack": "zmh2wG_quotaStyleRingTrack",
			"quotaStyleTabs": "zmh2wG_quotaStyleTabs",
			"root": "zmh2wG_root",
			"rowAlert": "zmh2wG_rowAlert",
			"srOnly": "zmh2wG_srOnly",
			"stageBar": "zmh2wG_stageBar",
			"stageReadout": "zmh2wG_stageReadout",
			"stageReadoutDot": "zmh2wG_stageReadoutDot",
			"swatchAccent": "zmh2wG_swatchAccent",
			"swatchSuccess": "zmh2wG_swatchSuccess",
			"swatchWarn": "zmh2wG_swatchWarn",
			"switchRow": "zmh2wG_switchRow",
			"textLink": "zmh2wG_textLink",
			"textLinkAccent": "zmh2wG_textLinkAccent",
			"themeGrid": "zmh2wG_themeGrid",
			"themeSampleRow": "zmh2wG_themeSampleRow",
			"themeSampleText": "zmh2wG_themeSampleText",
			"themeSampleTrack": "zmh2wG_themeSampleTrack",
			"themeSub": "zmh2wG_themeSub",
			"themeSwatches": "zmh2wG_themeSwatches",
			"themeTitle": "zmh2wG_themeTitle",
			"themeTop": "zmh2wG_themeTop",
			"zone": "zmh2wG_zone"
		};
		// src/client/settings/Appearance.tsx
		const APPEARANCE_TAB_FIELDS = [
			"appearanceTheme",
			"showSidebarQuota",
			"showComposerUsage",
			"sidebarQuotaStyle",
			"showModelMultiplier",
			"usagePillStyle",
			"usagePanelStyle",
			"usagePillBorder",
			"usagePillMonthlyBorder",
			"usageDisplay"
		];
		const SANDBOX_NORMAL_WINDOWS = {
			rolling: {
				status: "ok",
				percent: 24,
				resetsAt: "2026-11-17T00:00:00Z"
			},
			weekly: {
				status: "ok",
				percent: 48,
				resetsAt: "2026-11-24T00:00:00Z"
			},
			monthly: {
				status: "ok",
				percent: 38,
				resetsAt: "2026-12-01T00:00:00Z"
			}
		};
		const SANDBOX_ALERT_WINDOWS = {
			rolling: {
				status: "ok",
				percent: 24,
				resetsAt: "2026-11-17T00:00:00Z"
			},
			weekly: {
				status: "ok",
				percent: 48,
				resetsAt: "2026-11-24T00:00:00Z"
			},
			monthly: {
				status: "ok",
				percent: 62,
				resetsAt: "2026-12-01T00:00:00Z"
			}
		};
		function AppearanceSettings({ state, t, disabled, saving, onEdit, resetField, setSidebarEntry, surface = "settings" }) {
			const scheme = useHostScheme();
			const draftTheme = state.appearanceTheme.text === "classic" ? "classic" : "native";
			const tokens = GO_THEME_TOKENS[draftTheme][scheme];
			const locked = disabled || state.saving;
			const [sandboxAlert, setSandboxAlert] = (0, react.useState)(false);
			const sandboxWindows = sandboxAlert ? SANDBOX_ALERT_WINDOWS : SANDBOX_NORMAL_WINDOWS;
			const [sidebarExpanded, setSidebarExpanded] = (0, react.useState)(false);
			const selectedQuotaStyle = resolveSidebarQuotaStyle(state.sidebarQuotaStyle.text);
			const quotaStyleId = "opencode-go-sidebar-quota-style";
			const composerUsageEnabled = state.showComposerUsage.text !== "false";
			const sidebarOff = state.showSidebarQuota.text !== "true";
			const showSidebarLayouts = !sidebarOff || sidebarExpanded;
			const themeId = "opencode-go-appearance-theme";
			const themeDescribedBy = state.appearanceTheme.invalid ? `${themeId}-hint ${themeId}-error` : `${themeId}-hint`;
			const styleId = "opencode-go-usage-pill-style";
			const styleDescribedBy = state.usagePillStyle.invalid ? `${styleId}-hint ${styleId}-error` : `${styleId}-hint`;
			const selectedStyle = USAGE_PILL_STYLES.includes(state.usagePillStyle?.text ?? "") ? state.usagePillStyle.text : DEFAULT_USAGE_PILL_STYLE;
			const panelStyleId = "opencode-go-usage-panel-style";
			const selectedPanelStyle = resolveUsagePanelStyle(state.usagePanelStyle?.text);
			const panelStyleDescribedBy = state.usagePanelStyle?.invalid ? `${panelStyleId}-hint ${panelStyleId}-error` : `${panelStyleId}-hint`;
			const borderEnabled = state.usagePillBorder?.text !== "false";
			const monthlyBorderMode = resolveUsagePillMonthlyBorder(state.usagePillMonthlyBorder?.text);
			const composerOff = state.usageDisplay?.text === "off";
			const canReset = APPEARANCE_TAB_FIELDS.some((field) => state[field]?.overridden || state[field]?.invalid);
			const writeFailed = state.writeFailed !== void 0 && APPEARANCE_TAB_FIELDS.includes(state.writeFailed);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Appearance_module_css_default.root,
				"data-surface": surface,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: Appearance_module_css_default.group,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Appearance_module_css_default.groupHeader,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Appearance_module_css_default.groupTitle,
								children: t("appearanceGroupTheme")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Appearance_module_css_default.groupNote,
								children: t("appearanceImmediateNote")
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Appearance_module_css_default.groupCard,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("fieldset", {
								className: Appearance_module_css_default.fieldset,
								role: "radiogroup",
								"aria-labelledby": `${themeId}-label`,
								"aria-describedby": themeDescribedBy,
								"aria-invalid": state.appearanceTheme.invalid || void 0,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("legend", {
										id: `${themeId}-label`,
										className: Appearance_module_css_default.srOnly,
										children: t("appearanceThemeLabel")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										id: `${themeId}-hint`,
										className: Appearance_module_css_default.srOnly,
										children: t("appearanceThemeHint")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: Appearance_module_css_default.themeGrid,
										children: OPENCODE_GO_THEMES.map((value) => {
											const selected = state.appearanceTheme.text === value;
											return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
												className: Appearance_module_css_default.pickCard,
												"data-selected": selected,
												"data-disabled": locked,
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
														type: "radio",
														name: themeId,
														value,
														className: Appearance_module_css_default.srOnly,
														"aria-label": t(`appearanceTheme_${value}`),
														checked: selected,
														disabled: locked,
														"aria-describedby": themeDescribedBy,
														onChange: () => {
															onEdit("appearanceTheme", value);
														}
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: Appearance_module_css_default.themeTop,
														style: themeStyle(GO_THEME_TOKENS[value][scheme]),
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: Appearance_module_css_default.themeTitle,
															"data-theme-id": value,
															children: t(`appearanceTheme_${value}`)
														}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
															className: Appearance_module_css_default.themeSwatches,
															"aria-hidden": "true",
															children: [
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { className: Appearance_module_css_default.swatchAccent }),
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { className: Appearance_module_css_default.swatchSuccess }),
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { className: Appearance_module_css_default.swatchWarn })
															]
														})]
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: Appearance_module_css_default.themeSub,
														children: t(`appearanceThemeTag_${value}`)
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: Appearance_module_css_default.themeSampleRow,
														style: themeStyle(GO_THEME_TOKENS[value][scheme]),
														"aria-hidden": "true",
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
															className: Appearance_module_css_default.themeSampleText,
															children: [
																t("usageRollingShort"),
																" 24% · ",
																t("usageWeekShort"),
																" 48%"
															]
														}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: Appearance_module_css_default.themeSampleTrack,
															children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {})
														})]
													})
												]
											}, value);
										})
									}),
									state.appearanceTheme.invalid ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										id: `${themeId}-error`,
										className: Section_module_css_default.rowInvalid,
										role: "alert",
										children: t("invalidValue")
									}) : null
								]
							})
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: Appearance_module_css_default.group,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Appearance_module_css_default.groupHeader,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Appearance_module_css_default.groupTitle,
								children: t("appearanceGroupComposer")
							}), composerOff ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Appearance_module_css_default.groupNote,
								children: t("usageDisplayOffNote")
							}) : null]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Appearance_module_css_default.groupCard,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Appearance_module_css_default.fieldRow,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
										id: "opencode-go-usage-display",
										label: t("usageDisplayLabel"),
										summary: t("usageDisplaySummary"),
										hint: t("usageDisplayHint"),
										field: state.usageDisplay,
										options: USAGE_DISPLAY_MODES.map((value) => ({
											value,
											label: t(`usageDisplay_${value}`)
										})),
										invalidLabel: t("invalidValue"),
										disabled: locked,
										onEdit: (text) => {
											onEdit("usageDisplay", text);
										}
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Appearance_module_css_default.switchRow,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: Section_module_css_default.settingCopy,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: Section_module_css_default.rowLabel,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: Section_module_css_default.rowTitle,
												children: t("showComposerUsageLabel")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HintMark, { hint: t("showComposerUsageHint") })]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: Section_module_css_default.settingDesc,
											children: t("showComposerUsageSummary")
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
										checked: composerUsageEnabled,
										label: t("showComposerUsageLabel"),
										disabled: locked,
										onChange: (next) => {
											onEdit("showComposerUsage", String(next));
										}
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Appearance_module_css_default.zone,
									"data-inactive": composerOff ? "true" : void 0,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("fieldset", {
											className: Appearance_module_css_default.blockField,
											role: "radiogroup",
											"aria-labelledby": `${styleId}-label`,
											"aria-describedby": styleDescribedBy,
											"aria-invalid": state.usagePillStyle.invalid || void 0,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("legend", {
													className: Appearance_module_css_default.panelLegend,
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														id: `${styleId}-label`,
														className: Section_module_css_default.rowTitle,
														children: t("usagePillStyleLabel")
													})
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
													id: `${styleId}-hint`,
													className: `${Section_module_css_default.settingDesc} ${Appearance_module_css_default.blockDesc}`,
													children: t(`appearancePillDesc_${selectedStyle}`)
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: Appearance_module_css_default.pillTray,
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														className: Appearance_module_css_default.pillStage,
														style: themeStyle(tokens),
														"data-appearance-sandbox": "",
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: Appearance_module_css_default.stageBar,
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
																className: Appearance_module_css_default.stageReadout,
																"data-tone": sandboxAlert ? "alert" : void 0,
																children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
																	className: Appearance_module_css_default.stageReadoutDot,
																	"aria-hidden": "true"
																}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("appearanceSandboxMonthlyReadout", { percent: sandboxWindows.monthly.percent }).replaceAll("{percent}", String(sandboxWindows.monthly.percent)) })]
															}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																className: Appearance_module_css_default.modeSeg,
																role: "group",
																"aria-label": t("appearanceSandboxTitle"),
																children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																	type: "button",
																	className: Appearance_module_css_default.modeSegBtn,
																	"data-active": !sandboxAlert ? "true" : void 0,
																	"aria-pressed": !sandboxAlert,
																	onClick: () => {
																		setSandboxAlert(false);
																	},
																	children: t("appearanceSandboxNormalToggle")
																}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																	type: "button",
																	className: Appearance_module_css_default.modeSegBtn,
																	"data-active": sandboxAlert ? "true" : void 0,
																	"data-tone": "alert",
																	"aria-pressed": sandboxAlert,
																	onClick: () => {
																		setSandboxAlert(true);
																	},
																	children: t("appearanceSandboxAlertToggle")
																})]
															})]
														}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: Appearance_module_css_default.composerMock,
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
																className: Appearance_module_css_default.composerPrompt,
																"aria-hidden": "true",
																children: t("appearanceSandboxComposerHint")
															}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																className: Appearance_module_css_default.composerFoot,
																children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: Appearance_module_css_default.composerLeft,
																	"aria-hidden": "true",
																	children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																		className: Appearance_module_css_default.composerModelChip,
																		children: "OpenCode Go ▾"
																	})
																}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
																	className: Appearance_module_css_default.composerRight,
																	children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(UsageTriggerPreview, {
																		style: selectedStyle,
																		border: borderEnabled,
																		monthlyBorder: monthlyBorderMode,
																		rolling: sandboxWindows.rolling,
																		weekly: sandboxWindows.weekly,
																		monthly: sandboxWindows.monthly,
																		rollingShort: t("usageRollingShort"),
																		weekShort: t("usageWeekShort"),
																		accountName: t("appearanceSandboxAccount"),
																		measureKey: draftTheme,
																		className: Appearance_module_css_default.appearanceSample
																	}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																		className: Appearance_module_css_default.composerSend,
																		"aria-hidden": "true",
																		children: "↑"
																	})]
																})]
															})]
														})]
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
														className: Appearance_module_css_default.pillChipTrack,
														children: USAGE_PILL_STYLES.map((value) => {
															const selected = selectedStyle === value;
															return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
																className: Appearance_module_css_default.pillChip,
																"data-selected": selected,
																"data-disabled": locked,
																children: [
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
																		type: "radio",
																		name: styleId,
																		value,
																		className: Appearance_module_css_default.srOnly,
																		"aria-label": t(`usagePillStyle_${value}`),
																		checked: selected,
																		disabled: locked,
																		"aria-describedby": styleDescribedBy,
																		onChange: () => {
																			onEdit("usagePillStyle", value);
																		}
																	}),
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PillStyleGlyph, { style: value }),
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(`usagePillStyle_${value}`) })
																]
															}, value);
														})
													})]
												}),
												state.usagePillStyle.invalid ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
													id: `${styleId}-error`,
													className: Section_module_css_default.rowInvalid,
													role: "alert",
													children: t("invalidValue")
												}) : null
											]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: Appearance_module_css_default.switchRow,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: Section_module_css_default.settingCopy,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: Section_module_css_default.rowLabel,
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: Section_module_css_default.rowTitle,
														children: t("usagePillBorderLabel")
													})
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
													className: Section_module_css_default.settingDesc,
													children: t("usagePillBorderSummary")
												})]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
												checked: borderEnabled,
												label: t("usagePillBorderLabel"),
												disabled: locked,
												onChange: (next) => {
													onEdit("usagePillBorder", String(next));
												}
											})]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: Appearance_module_css_default.fieldRow,
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ValueField, {
												id: "opencode-go-usage-pill-monthly-border",
												label: t("usagePillMonthlyBorderLabel"),
												summary: t("usagePillMonthlyBorderSummary"),
												hint: t("usagePillMonthlyBorderHint"),
												field: state.usagePillMonthlyBorder,
												options: USAGE_PILL_MONTHLY_BORDER_MODES.map((value) => ({
													value,
													label: t(`usagePillMonthlyBorder_${value}`)
												})),
												invalidLabel: t("invalidValue"),
												disabled: locked,
												onEdit: (text) => {
													onEdit("usagePillMonthlyBorder", text);
												}
											})
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("fieldset", {
											className: Appearance_module_css_default.blockField,
											role: "radiogroup",
											"aria-labelledby": `${panelStyleId}-label`,
											"aria-describedby": panelStyleDescribedBy,
											"aria-invalid": state.usagePanelStyle?.invalid || void 0,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("legend", {
													className: Appearance_module_css_default.panelLegend,
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														id: `${panelStyleId}-label`,
														className: Section_module_css_default.rowTitle,
														children: t("usagePanelStyleLabel")
													})
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
													id: `${panelStyleId}-hint`,
													className: `${Section_module_css_default.settingDesc} ${Appearance_module_css_default.blockDesc}`,
													children: t("usagePanelStyleHint")
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: Appearance_module_css_default.panelTray,
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
														className: Appearance_module_css_default.previewStage,
														style: themeStyle(tokens),
														children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PanelStylePreview, {
															style: selectedPanelStyle,
															tokens,
															t
														})
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
														className: Appearance_module_css_default.panelChipTrack,
														children: USAGE_PANEL_STYLES.map((style) => {
															const selected = selectedPanelStyle === style;
															return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
																className: Appearance_module_css_default.panelChip,
																"data-selected": selected,
																"data-disabled": locked,
																children: [
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
																		type: "radio",
																		name: panelStyleId,
																		value: style,
																		className: Appearance_module_css_default.srOnly,
																		"aria-label": t(`usagePanelStyle_${style}`),
																		checked: selected,
																		disabled: locked,
																		"aria-describedby": panelStyleDescribedBy,
																		onChange: () => {
																			onEdit("usagePanelStyle", style);
																		}
																	}),
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																		className: Appearance_module_css_default.panelChipName,
																		children: t(`usagePanelStyle_${style}`)
																	}),
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																		className: Appearance_module_css_default.panelChipTag,
																		children: t(`usagePanelStyleTag_${style}`)
																	})
																]
															}, style);
														})
													})]
												}),
												state.usagePanelStyle?.invalid ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
													id: `${panelStyleId}-error`,
													className: Section_module_css_default.rowInvalid,
													role: "alert",
													children: t("invalidValue")
												}) : null
											]
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: Appearance_module_css_default.group,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Appearance_module_css_default.groupHeader,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Appearance_module_css_default.groupTitle,
								children: t("appearanceGroupWorkspace")
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Appearance_module_css_default.groupCard,
							children: [
								setSidebarEntry ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Appearance_module_css_default.switchRow,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: Section_module_css_default.settingCopy,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Section_module_css_default.rowTitle,
											children: t("sidebarEntryLabel")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: Section_module_css_default.settingDesc,
											children: t("sidebarEntrySummary")
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
										checked: state.sidebarEntry,
										label: t("sidebarEntryLabel"),
										disabled: locked || state.pickerSaving,
										onChange: setSidebarEntry
									})]
								}), state.sidebarEntryFailed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: `${Section_module_css_default.failedNote} ${Appearance_module_css_default.rowAlert}`,
									role: "alert",
									children: t("sidebarEntryFailed")
								}) : null] }) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Appearance_module_css_default.switchRow,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: Section_module_css_default.settingCopy,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: Section_module_css_default.rowLabel,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: Section_module_css_default.rowTitle,
												children: t("showSidebarQuotaLabel")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HintMark, { hint: t("showSidebarQuotaHint") })]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: Section_module_css_default.settingDesc,
											children: t("showSidebarQuotaSummary")
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
										checked: !sidebarOff,
										label: t("showSidebarQuotaLabel"),
										disabled: locked,
										onChange: (next) => {
											onEdit("showSidebarQuota", String(next));
										}
									})]
								}),
								showSidebarLayouts ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("fieldset", {
									className: Appearance_module_css_default.blockField,
									role: "radiogroup",
									"aria-labelledby": `${quotaStyleId}-label`,
									"aria-describedby": `${quotaStyleId}-hint`,
									"aria-invalid": state.sidebarQuotaStyle?.invalid || void 0,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("legend", {
											className: Appearance_module_css_default.blockLegendRow,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												id: `${quotaStyleId}-label`,
												className: Section_module_css_default.rowTitle,
												children: t("sidebarQuotaStyleLabel")
											}), sidebarOff ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: Appearance_module_css_default.textLink,
												onClick: () => {
													setSidebarExpanded(false);
												},
												children: t("sidebarQuotaStyleCollapse")
											}) : null]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											id: `${quotaStyleId}-hint`,
											className: Appearance_module_css_default.srOnly,
											children: t("sidebarQuotaStyleHint")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: Appearance_module_css_default.quotaStyleGrid,
											children: SIDEBAR_QUOTA_STYLES.map((style) => {
												const selected = selectedQuotaStyle === style;
												return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
													className: Appearance_module_css_default.pickCard,
													"data-selected": selected,
													"data-disabled": locked,
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
															type: "radio",
															name: quotaStyleId,
															value: style,
															className: Appearance_module_css_default.srOnly,
															"aria-label": t(`sidebarQuotaStyle_${style}`),
															checked: selected,
															disabled: locked,
															onChange: () => {
																onEdit("sidebarQuotaStyle", style);
															}
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
															className: Appearance_module_css_default.choiceTop,
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																className: Appearance_module_css_default.choiceName,
																children: t(`sidebarQuotaStyle_${style}`)
															}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																className: Appearance_module_css_default.choiceCheck,
																"data-selected": selected ? "true" : void 0,
																"aria-hidden": "true",
																children: selected ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
																	viewBox: "0 0 12 12",
																	fill: "none",
																	stroke: "currentColor",
																	strokeWidth: "1.9",
																	strokeLinecap: "round",
																	strokeLinejoin: "round",
																	children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.5 6.2 5 8.7 9.5 3.6" })
																}) : null
															})]
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
															className: Appearance_module_css_default.quotaChrome,
															"aria-hidden": "true",
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {})]
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarQuotaStylePreview, {
															style,
															tokens,
															t
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: Appearance_module_css_default.choiceSub,
															children: t(`sidebarQuotaStyleTag_${style}`)
														})
													]
												}, style);
											})
										}),
										state.sidebarQuotaStyle?.invalid ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											id: `${quotaStyleId}-error`,
											className: Section_module_css_default.rowInvalid,
											role: "alert",
											children: t("invalidValue")
										}) : null
									]
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Appearance_module_css_default.collapsedBar,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: Appearance_module_css_default.collapsedText,
										children: (() => {
											const styleName = t(`sidebarQuotaStyle_${selectedQuotaStyle}`);
											return t("sidebarQuotaStyleCollapsedHint", { style: styleName }).replaceAll("{style}", styleName);
										})()
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: Appearance_module_css_default.textLinkAccent,
										onClick: () => {
											setSidebarExpanded(true);
										},
										children: [t("sidebarQuotaStyleExpand"), " ▾"]
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: Appearance_module_css_default.group,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Appearance_module_css_default.groupHeader,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Appearance_module_css_default.groupTitle,
								children: t("appearanceGroupPicker")
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Appearance_module_css_default.groupCard,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Appearance_module_css_default.switchRow,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Section_module_css_default.settingCopy,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: Section_module_css_default.rowLabel,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Section_module_css_default.rowTitle,
											children: t("showModelMultiplierLabel")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HintMark, { hint: t("showModelMultiplierHint") })]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: Section_module_css_default.settingDesc,
										children: t("showModelMultiplierSummary")
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
									checked: (state.showModelMultiplier?.text ?? String(true)) !== "false",
									label: t("showModelMultiplierLabel"),
									disabled: locked,
									onChange: (next) => {
										onEdit("showModelMultiplier", String(next));
									}
								})]
							})
						})]
					}),
					writeFailed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: Section_module_css_default.failedNote,
						role: "alert",
						children: t("immediateWriteFailed")
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Appearance_module_css_default.footer,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: Section_module_css_default.reset,
							disabled: disabled || saving || !canReset,
							onClick: () => {
								for (const field of APPEARANCE_TAB_FIELDS) if (state[field]?.overridden || state[field]?.invalid) resetField(field);
							},
							children: t("usageAppearanceReset")
						})
					})
				]
			});
		}
		function PillStyleGlyph({ style }) {
			if (style === "badge") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: Appearance_module_css_default.pillGlyph,
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { className: Appearance_module_css_default.pillGlyphDot })
			});
			if (style === "concentric") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: Appearance_module_css_default.pillGlyph,
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 14 14",
					fill: "none",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "7",
						cy: "7",
						r: "5.3",
						stroke: "var(--go-accent)",
						strokeWidth: "1.5"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "7",
						cy: "7",
						r: "2.6",
						stroke: "var(--go-success)",
						strokeWidth: "1.5"
					})]
				})
			});
			if (style === "fill") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: Appearance_module_css_default.pillGlyph,
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: Appearance_module_css_default.pillGlyphFill,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {})
				})
			});
			if (style === "bars") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: Appearance_module_css_default.pillGlyph,
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: Appearance_module_css_default.pillGlyphBars,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {})]
				})
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: Appearance_module_css_default.pillGlyph,
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 18 12",
					fill: "none",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "5",
						cy: "6",
						r: "3.6",
						stroke: "var(--go-accent)",
						strokeWidth: "1.5"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "13",
						cy: "6",
						r: "3.6",
						stroke: "var(--go-success)",
						strokeWidth: "1.5"
					})]
				})
			});
		}
		function PanelStylePreview({ style, tokens, t }) {
			const accountName = t("appearanceSandboxAccount");
			const backupName = t("appearanceSandboxBackupAccount");
			const rows = [
				{
					key: "rolling",
					label: t("usage_rolling"),
					reset: "3h",
					percent: 24
				},
				{
					key: "weekly",
					label: t("usage_weekly"),
					reset: "5d",
					percent: 48
				},
				{
					key: "monthly",
					label: t("usage_monthly"),
					reset: "12d",
					percent: 38
				}
			];
			const accounts = [{
				name: accountName,
				initial: Array.from(accountName.trim())[0]?.toUpperCase() || "A",
				rolling: 24,
				weekly: 48,
				selected: true
			}, {
				name: backupName,
				initial: Array.from(backupName.trim())[0]?.toUpperCase() || "B",
				rolling: 62,
				weekly: 15,
				selected: false
			}];
			const shortR = t("usageRollingShort");
			const shortW = t("usageWeekShort");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: Appearance_module_css_default.panelPreviewWrap,
				style: themeStyle(tokens),
				"data-style": style,
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: Appearance_module_css_default.panelStylePreview,
					"data-style": style,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: Appearance_module_css_default.panelStyleHead,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Appearance_module_css_default.panelStyleTitle,
								children: t("usageTitle")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: Appearance_module_css_default.panelStyleChip,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: accountName }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("em", {
										className: Appearance_module_css_default.panelChipCaret,
										children: "▾"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Appearance_module_css_default.panelStyleBody,
							children: rows.map((row) => {
								const filled = row.percent === 0 ? 0 : Math.max(1, Math.round(row.percent / 100 * 20));
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: Appearance_module_css_default.panelStyleRow,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: Appearance_module_css_default.panelStyleMeta,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: Appearance_module_css_default.panelStyleLabel,
											children: [
												style === "tonal" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { "data-tier": row.key }) : null,
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: row.label }),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", {
													className: Appearance_module_css_default.panelStyleReset,
													children: style === "segmented" ? `· ${row.reset}` : row.reset
												})
											]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: [row.percent, "%"] })]
									}), style === "segmented" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: Appearance_module_css_default.panelStyleSegs,
										children: Array.from({ length: 20 }, (_, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { "data-active": idx < filled ? "true" : void 0 }, idx))
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: Appearance_module_css_default.panelStyleTrack,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
											"data-tier": row.key,
											style: { width: `${row.percent}%` }
										})
									})]
								}, row.key);
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: Appearance_module_css_default.panelStyleFoot,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Appearance_module_css_default.panelFootBtn,
								children: t("analyticsOpen")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: Appearance_module_css_default.panelFootRight,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Appearance_module_css_default.panelFootTime,
									children: "14:10"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Appearance_module_css_default.panelFootRefresh,
									children: t("usageRefresh")
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: Appearance_module_css_default.panelStyleMiniPop,
					"data-style": style,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: Appearance_module_css_default.miniPopHead,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(style === "precision" ? "accountSwitchPopoverTitle" : "accountSwitchTitle") }), style === "precision" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: "2" }) : null]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Appearance_module_css_default.miniPopList,
						children: accounts.map((acc) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: Appearance_module_css_default.miniPopRow,
							"data-selected": acc.selected ? "true" : void 0,
							children: [
								style === "tonal" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Appearance_module_css_default.miniPopAvatar,
									children: acc.initial
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Appearance_module_css_default.miniPopDot,
									"data-selected": acc.selected ? "true" : void 0
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: Appearance_module_css_default.miniPopMain,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: Appearance_module_css_default.miniPopName,
										children: acc.name
									}), style === "tonal" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: Appearance_module_css_default.miniPopBars,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Appearance_module_css_default.miniPopBar,
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { style: { width: `${acc.rolling}%` } })
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Appearance_module_css_default.miniPopBar,
											"data-role": "weekly",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", { style: { width: `${acc.weekly}%` } })
										})]
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: Appearance_module_css_default.miniPopMeta,
										children: style === "segmented" ? `${shortR} ${acc.rolling}% / ${shortW} ${acc.weekly}%` : `${shortR} ${acc.rolling}% · ${shortW} ${acc.weekly}%`
									})]
								}),
								acc.selected ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Appearance_module_css_default.miniPopCheck,
									children: style === "tonal" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("em", { children: "✓" }) : "✓"
								}) : null
							]
						}, acc.name))
					})]
				})]
			});
		}
		function SidebarQuotaStylePreview({ style, tokens, t }) {
			const shortR = "5h";
			const shortW = t("usageWeekShort");
			const shortM = t("usageMonthShort");
			const rows = [
				{
					percent: 62,
					tier: "rolling",
					short: shortR
				},
				{
					percent: 41,
					tier: "weekly",
					short: shortW
				},
				{
					percent: 38,
					tier: "monthly",
					short: shortM
				}
			];
			const forecastText = t("appearanceSidebarForecastPreview", { percent: 54 }).replaceAll("{percent}", "54");
			const forecastStrip = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: Appearance_module_css_default.quotaStyleForecast,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: Appearance_module_css_default.quotaStyleForecastText,
					children: forecastText
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 26 10",
					fill: "none",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M1 8 L11 5",
						stroke: "currentColor",
						strokeWidth: "1.3",
						strokeLinecap: "round"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M11 5 L25 2",
						stroke: "currentColor",
						strokeWidth: "1.2",
						strokeDasharray: "2 2",
						strokeLinecap: "round",
						opacity: ".7"
					})]
				})]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: Appearance_module_css_default.quotaStylePreview,
				style: themeStyle(tokens),
				"data-style": style,
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: Appearance_module_css_default.quotaStylePreviewHead,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: Appearance_module_css_default.quotaStyleBrand,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GoRowIcon, {
							size: 12,
							className: Appearance_module_css_default.quotaStyleLogo
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "OpenCode Go" })]
					}), style === "compact" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: Appearance_module_css_default.quotaStyleQuickNav,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							"data-active": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
								viewBox: "0 0 12 12",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "1.4",
								strokeLinecap: "round",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.5 9.5V6M6 9.5V2.5M9.5 9.5V4.5" })
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
							viewBox: "0 0 12 12",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.4",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2 9.2 4.8 6l2.2 1.8L10 3.2" })
						}) })]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Appearance_module_css_default.quotaStyleAccount,
						children: t("appearanceSandboxAccount")
					})]
				}), style === "segmented" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: Appearance_module_css_default.quotaStyleTabs,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							"data-active": "true",
							children: t("sidebarQuotaStylePreviewQuota")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("sidebarQuotaStylePreviewTrend") })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Appearance_module_css_default.quotaStyleCompactRows,
						children: rows.map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: row.short }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
								"data-tier": row.tier,
								style: { width: `${row.percent}%` }
							}) }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: [row.percent, "%"] })
						] }, row.tier))
					}),
					forecastStrip
				] }) : style === "gauge" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: Appearance_module_css_default.quotaStyleGauge,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: Appearance_module_css_default.quotaStyleRing,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 36 36",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
								cx: "18",
								cy: "18",
								r: "14",
								className: Appearance_module_css_default.quotaStyleRingTrack
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
								cx: "18",
								cy: "18",
								r: "14",
								className: Appearance_module_css_default.quotaStyleRingArc,
								strokeDasharray: "87.96",
								strokeDashoffset: (87.96 * (1 - rows[2].percent / 100)).toFixed(2)
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [rows[2].percent, "%"] })]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: Appearance_module_css_default.quotaStyleCompactRows,
						children: [rows.slice(0, 2).map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: row.short }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
								"data-tier": row.tier,
								style: { width: `${row.percent}%` }
							}) }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: [row.percent, "%"] })
						] }, row.tier)), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: Appearance_module_css_default.quotaStyleCycle,
							children: ["12d · ", shortM]
						})]
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: Appearance_module_css_default.quotaStyleBottomNav,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						"data-active": "true",
						children: t("sidebarQuotaStylePreviewQuota")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("sidebarQuotaStylePreviewTrend") })]
				})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: Appearance_module_css_default.quotaStyleCompactRows,
					"data-centered": "true",
					children: rows.map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("small", { children: row.short }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("i", {
							"data-tier": row.tier,
							style: { width: `${row.percent}%` }
						}) }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: [row.percent, "%"] })
					] }, row.tier))
				}), forecastStrip] })]
			});
		}
		// src/client/settings/Models.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/settings/Models.module.css", ".ExYcEW_modelList,.ExYcEW_modelDetailScroll{--scrollbar-thumb:var(--go-border-strong);--scrollbar-track:transparent;scrollbar-width:auto;scrollbar-color:var(--scrollbar-thumb) var(--scrollbar-track)}.ExYcEW_modelList:hover,.ExYcEW_modelDetailScroll:hover{--scrollbar-thumb:var(--go-muted)}@supports not (scrollbar-color:auto){.ExYcEW_modelList::-webkit-scrollbar,.ExYcEW_modelDetailScroll::-webkit-scrollbar{width:12px;height:12px}.ExYcEW_modelList::-webkit-scrollbar-track,.ExYcEW_modelDetailScroll::-webkit-scrollbar-track{background:var(--scrollbar-track)}.ExYcEW_modelList::-webkit-scrollbar-thumb,.ExYcEW_modelDetailScroll::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);background-clip:content-box;border:3px solid #0000;border-radius:999px}}.ExYcEW_cardModelsPage{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);box-shadow:var(--go-card-shadow);flex-direction:column;flex:1 0 auto;padding:16px 18px;display:flex}.ExYcEW_cardModelsPage>.ExYcEW_modelsBody{flex:1 0 auto;padding-top:0}.ExYcEW_limitsEditor{flex-direction:column;flex:1 0 auto;gap:8px;padding-top:2px;display:flex}.ExYcEW_cardModelsPage .ExYcEW_modelPanel{flex:1 0 auto}.ExYcEW_modelSearchRow{flex-wrap:wrap;align-items:center;gap:6px 8px;display:flex}.ExYcEW_modelSearchRow>[type=search]{width:0;min-width:130px;height:32px;font-size:var(--go-fs-xs);flex:150px;padding:0 10px}.ExYcEW_modelQuickFilters{border:1px solid var(--go-border);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);flex:none;align-items:center;gap:2px;padding:2px;display:inline-flex}.ExYcEW_modelQuickFilter{border-radius:calc(var(--go-radius-control) - 2px);height:26px;font:inherit;font-size:var(--go-fs-xs);color:var(--go-muted);white-space:nowrap;cursor:pointer;background:0 0;border:1px solid #0000;align-items:center;gap:4px;padding:0 8px;line-height:1;transition:color .12s,background .12s;display:inline-flex}.ExYcEW_modelQuickFilter:hover{color:var(--go-text)}.ExYcEW_modelQuickFilter[aria-pressed=true]{background:var(--go-surface-3);border-color:var(--go-border-elevated);color:var(--go-text);box-shadow:var(--go-tile-shadow);font-weight:500}.ExYcEW_modelQuickFilter span{font-family:var(--go-number-font);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;opacity:.78}.ExYcEW_modelQuickFilter:focus-visible,.ExYcEW_modelPopoverTrigger:focus-visible,.ExYcEW_modelBatchTrigger:focus-visible,.ExYcEW_popoverItem:focus-visible,.ExYcEW_popoverResetBtn:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.ExYcEW_popoverWrap{flex:none;display:inline-flex;position:relative}.ExYcEW_preferencesWrap{position:static}.ExYcEW_modelPopoverTrigger,.ExYcEW_modelBatchTrigger{border:1px solid var(--go-border-strong);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);color:var(--go-text);font:inherit;font-size:var(--go-fs-xs);white-space:nowrap;cursor:pointer;align-items:center;gap:5px;line-height:1;transition:border-color .12s,background .12s,color .12s;display:inline-flex}.ExYcEW_modelPopoverTrigger{height:32px;color:var(--go-muted);box-sizing:border-box;justify-content:space-between;inline-size:7.5rem;padding:0 9px}.ExYcEW_modelPopoverTrigger>span{text-overflow:ellipsis;text-align:start;flex:auto;min-inline-size:0;overflow:hidden}.ExYcEW_modelBatchTrigger{height:28px;font-size:var(--go-fs-xs);padding:0 9px}.ExYcEW_modelPopoverTrigger:hover,.ExYcEW_modelBatchTrigger:hover{border-color:var(--go-border-elevated);background:var(--go-surface-2);color:var(--go-text)}.ExYcEW_modelPopoverTrigger[data-active=true]{border-color:color-mix(in srgb, var(--go-accent) 48%, var(--go-border));background:var(--go-accent-soft);color:var(--go-accent);font-weight:500}.ExYcEW_popoverChevron,.ExYcEW_popoverChevronOpen{opacity:.75;flex:none;width:12px;height:12px;transition:transform .14s}.ExYcEW_popoverChevronOpen{transform:rotate(180deg)}.ExYcEW_modelPopover{top:calc(100% + 5px);z-index:20;border:1px solid var(--go-border-elevated);border-radius:var(--go-radius-popover);background:var(--go-surface);min-width:210px;box-shadow:var(--go-shadow);flex-direction:column;gap:2px;padding:6px;display:flex;position:absolute;inset-inline-end:0}.ExYcEW_popoverSectionTitle{font-size:var(--go-fs-2xs);color:var(--go-muted);padding:3px 8px 2px;font-weight:500;line-height:1.4}.ExYcEW_popoverItem{border-radius:var(--go-radius-small);width:100%;color:var(--go-text);font:inherit;font-size:var(--go-fs-xs);text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;justify-content:space-between;align-items:center;gap:12px;padding:6px 8px;line-height:1.4;display:flex}.ExYcEW_popoverItem:hover:not(:disabled){background:var(--go-surface-2)}.ExYcEW_popoverItem[aria-pressed=true]{background:var(--go-accent-soft);color:var(--go-accent);font-weight:500}.ExYcEW_popoverItem:disabled{opacity:.45;cursor:default}.ExYcEW_popoverCount{font-family:var(--go-number-font);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;color:var(--go-muted)}.ExYcEW_popoverItem[aria-pressed=true] .ExYcEW_popoverCount{color:var(--go-accent)}.ExYcEW_popoverCheck{font-size:var(--go-fs-xs);color:var(--go-accent)}.ExYcEW_popoverDivider{border:0;border-top:1px solid var(--go-border);margin:4px 2px}.ExYcEW_popoverResetBtn{border-radius:var(--go-radius-small);width:100%;color:var(--go-muted);font:inherit;font-size:var(--go-fs-xs);text-align:center;cursor:pointer;background:0 0;border:0;padding:5px 8px}.ExYcEW_popoverResetBtn:hover{background:var(--go-surface-2);color:var(--go-text)}.ExYcEW_popoverHint{max-width:232px;font-size:var(--go-fs-2xs);color:var(--go-muted);white-space:normal;margin:2px 8px 4px;line-height:1.45}.ExYcEW_batchUndo{border:1px solid color-mix(in srgb, var(--go-accent) 36%, var(--go-border));border-radius:var(--go-radius-option);background:color-mix(in srgb, var(--go-accent) 8%, var(--go-surface-2));font-size:var(--go-fs-xs);color:var(--go-text);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 12px;padding:7px 10px;line-height:1.45;display:flex}.ExYcEW_batchUndoActions{align-items:center;gap:8px;display:inline-flex}.ExYcEW_batchUndoBtn{border:1px solid var(--go-accent);border-radius:var(--go-radius-small);background:var(--go-surface);color:var(--go-accent);font:inherit;font-size:var(--go-fs-xs);cursor:pointer;padding:2px 8px;font-weight:500}.ExYcEW_batchUndoBtn:hover:not(:disabled){background:var(--go-accent-soft)}.ExYcEW_batchUndoBtn:focus-visible,.ExYcEW_batchDismissBtn:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.ExYcEW_batchDismissBtn{border-radius:var(--go-radius-small);width:22px;height:22px;color:var(--go-muted);font-size:var(--go-fs-md);cursor:pointer;background:0 0;border:0;place-items:center;padding:0;line-height:1;display:inline-grid}.ExYcEW_batchDismissBtn:hover{color:var(--go-text);background:var(--go-surface-2)}.ExYcEW_limitsFoot{border-top:1px solid var(--go-border-subtle);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 12px;margin:2px 0 0;padding:8px 0 0;display:flex}.ExYcEW_limitsFootNote{font-size:var(--go-fs-xs);color:var(--go-muted-soft);line-height:1.5}.ExYcEW_modelMeta{flex-wrap:wrap;align-items:center;gap:4px 9px;display:flex}.ExYcEW_modelMeta .ExYcEW_limitsModelId{flex:0 auto;min-width:0;max-width:100%}.ExYcEW_releaseDate{font-size:var(--go-fs-2xs);color:var(--go-muted);font-variant-numeric:tabular-nums;flex:none;line-height:1.4}.ExYcEW_releaseDate:before{content:\"·\";color:var(--go-muted-soft);margin-right:8px}.ExYcEW_limitsModelId{text-overflow:ellipsis;white-space:nowrap;font-family:var(--go-number-font);font-size:var(--go-fs-2xs);color:var(--go-muted);line-height:1.4;display:block;overflow:hidden}.ExYcEW_modelLayout{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface-sunken);flex:auto;grid-template-rows:minmax(0,1fr);grid-template-columns:minmax(0,36fr) minmax(0,64fr);min-height:280px;max-height:clamp(290px,100dvh - 380px,480px);display:grid;overflow:hidden}.ExYcEW_cardModelsPage .ExYcEW_modelLayout{min-height:144px;max-height:none}@media (height>480px){@container (width>440px){.ExYcEW_cardModelsPage .ExYcEW_modelLayout{contain:size}}}.ExYcEW_modelList{overscroll-behavior-x:contain;overscroll-behavior-y:auto;scrollbar-gutter:stable;border-right:1px solid var(--go-border);background:var(--go-surface-sunken);min-height:0;padding:4px 6px;scroll-padding-block:6px;overflow-y:auto}.ExYcEW_modelPanel{flex-direction:column;gap:8px;width:100%;min-width:0;display:flex}.ExYcEW_modelRow{grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding-right:6px;display:grid}.ExYcEW_modelRow+.ExYcEW_modelRow{border-top:1px solid var(--go-border-subtle)}.ExYcEW_modelRowSelected{background:color-mix(in srgb, var(--go-accent) 14%, var(--go-surface-2));border-radius:var(--go-radius-option);box-shadow:inset 2px 0 0 var(--go-accent);border-top-color:#0000}.ExYcEW_modelRow>[role=switch]{flex:0 0 36px;width:36px;min-width:36px}.ExYcEW_modelChoice{box-sizing:border-box;text-align:left;border-radius:var(--go-radius-option);width:100%;min-width:0;color:var(--go-text);cursor:pointer;background:0 0;border:0;flex-direction:column;align-items:flex-start;gap:2px;padding:8px 4px 8px 8px;display:flex;overflow:hidden}.ExYcEW_modelRow:hover:not(.ExYcEW_modelRowSelected){background:color-mix(in srgb, var(--go-surface-2) 65%, transparent);border-radius:var(--go-radius-option);border-top-color:#0000}.ExYcEW_modelName{width:100%;font-size:var(--go-fs-xs);text-overflow:ellipsis;white-space:nowrap;font-weight:500;line-height:1.4;display:block;overflow:hidden}.ExYcEW_modelRowMeta{flex-wrap:wrap;align-items:center;gap:5px;min-width:0;max-width:100%;display:flex}.ExYcEW_modelMultiplier{font-family:var(--go-number-font);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--go-muted);flex:none;line-height:16px}.ExYcEW_modelMultiplier[data-tone=peak]{color:var(--go-warning);font-weight:500}.ExYcEW_modelMultiplier[data-tone=free]{color:var(--go-success);font-weight:500}.ExYcEW_modelEffortBadge{border:1px solid color-mix(in srgb, var(--go-accent) 32%, var(--go-border));border-radius:var(--go-radius-small);background:var(--go-accent-soft);color:var(--go-accent);font-size:var(--go-fs-2xs);white-space:nowrap;flex:none;padding:0 5px;line-height:16px}.ExYcEW_effortSelect{border:1px solid var(--go-border-strong);border-radius:var(--go-radius-control);background:var(--go-surface);width:100%;max-width:240px;min-height:32px;color:var(--go-text);font:inherit;font-size:var(--go-fs-xs);cursor:pointer;padding:4px 10px;line-height:1.4}.ExYcEW_effortSelect:hover:not(:disabled){border-color:var(--go-border-elevated)}.ExYcEW_effortSelect:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.ExYcEW_effortSelect:disabled{opacity:.55;cursor:default}.ExYcEW_modelDetails{background:var(--go-surface-elevated);flex-direction:column;min-height:0;padding:0;display:flex;overflow:hidden}.ExYcEW_modelDetailHeader{flex-direction:column;flex:none;gap:6px;padding:16px 18px 11px;display:flex}.ExYcEW_modelDetails h3{font-family:var(--go-display-font);letter-spacing:var(--go-display-tracking);font-size:21px;line-height:1.25;font-weight:var(--go-display-weight);overflow-wrap:anywhere;margin:0}.ExYcEW_modelHeading{flex-wrap:wrap;align-items:center;gap:6px;display:flex}.ExYcEW_modelStatus{color:var(--go-muted);font-size:var(--go-fs-2xs);white-space:nowrap;flex:none;align-items:center;gap:5px;line-height:1.4;display:inline-flex}.ExYcEW_modelStatusDot{background:var(--go-muted-soft);border-radius:50%;flex:none;width:5px;height:5px}.ExYcEW_modelStatus[data-on=true]{color:var(--go-success)}.ExYcEW_modelStatus[data-on=true] .ExYcEW_modelStatusDot{background:var(--go-success)}.ExYcEW_modelDetailTabs{border-bottom:1px solid var(--go-border-subtle);flex:none;align-items:center;gap:20px;padding:0 18px;display:flex}.ExYcEW_modelDetailTab{color:var(--go-muted);font:inherit;font-size:var(--go-fs-xs);white-space:nowrap;cursor:pointer;background:0 0;border:0;border-bottom:2px solid #0000;border-radius:0;align-items:center;gap:6px;margin-bottom:-1px;padding:7px 0 9px;line-height:1.35;display:inline-flex;position:relative}.ExYcEW_modelDetailTab:hover{color:var(--go-text)}.ExYcEW_modelDetailTab[aria-selected=true]{color:var(--go-text);border-bottom-color:var(--go-accent);font-weight:600}.ExYcEW_modelDetailTab:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px;border-radius:3px}.ExYcEW_modelTabFlag{border:1px solid var(--go-border);background:var(--go-surface-2);height:17px;color:var(--go-muted);border-radius:999px;align-items:center;padding:0 5px;font-size:10px;font-weight:500;line-height:1;display:inline-flex}.ExYcEW_modelTabFlag[data-state=custom]{border-color:color-mix(in srgb, var(--go-warning) 32%, var(--go-border));background:color-mix(in srgb, var(--go-warning) 12%, transparent);color:var(--go-warning)}.ExYcEW_modelTabFlag[data-state=dirty]{border-color:color-mix(in srgb, var(--go-accent) 36%, var(--go-border));background:var(--go-accent-soft);color:var(--go-accent)}.ExYcEW_modelDetailScroll{overscroll-behavior-x:contain;overscroll-behavior-y:auto;scrollbar-gutter:stable;flex:auto;min-height:0;padding:14px 18px 18px;scroll-padding-block:6px;overflow-y:auto}.ExYcEW_modelTabPanel{flex-direction:column;gap:13px;min-width:0;display:flex}.ExYcEW_modelTabPanel[hidden]{display:none}.ExYcEW_detailSection{flex-direction:column;gap:8px;display:flex}.ExYcEW_sectionHead{align-items:center;gap:8px;min-height:16px;display:flex}.ExYcEW_sectionTitle{color:var(--go-muted);font-size:var(--go-fs-2xs);letter-spacing:.06em;white-space:nowrap;font-weight:600}.ExYcEW_sectionRule{background:var(--go-border-subtle);flex:auto;height:1px}.ExYcEW_sectionAside{color:var(--go-muted-soft);font-size:var(--go-fs-2xs);white-space:nowrap}.ExYcEW_capacityGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;display:grid}.ExYcEW_capacityCard{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-option);background:var(--go-surface-sunken);flex-direction:column;gap:3px;min-width:0;padding:9px 11px 10px;display:flex}.ExYcEW_capacityCard>.ExYcEW_statLabel{line-height:1.35}.ExYcEW_capacityValue{color:var(--go-text);letter-spacing:-.02em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;flex-wrap:wrap;align-items:baseline;gap:0 4px;font-size:17px;font-weight:600;line-height:1.3;display:flex}.ExYcEW_capacityUnit{color:var(--go-muted-soft);letter-spacing:0;font-size:10px;font-weight:400}.ExYcEW_stat{flex-direction:column;gap:4px;min-width:0;display:flex}.ExYcEW_statLabel{color:var(--go-muted);font-size:var(--go-fs-2xs);line-height:1.5}.ExYcEW_priceCard{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-option);background:var(--go-surface-sunken);flex-direction:column;gap:9px;padding:10px 11px 11px;display:flex}.ExYcEW_priceMultiplier{flex-direction:column;gap:2px;display:flex}.ExYcEW_priceRates{border-top:1px solid var(--go-border-subtle);flex-direction:column;gap:7px;padding-top:8px;display:flex}.ExYcEW_priceLabel{color:var(--go-muted);font-size:var(--go-fs-2xs);line-height:1.4}.ExYcEW_priceGrid{grid-template-columns:repeat(auto-fit,minmax(82px,1fr));gap:7px 10px;display:grid}.ExYcEW_priceItem{flex-direction:column;gap:1px;min-width:0;display:flex}.ExYcEW_priceItemLabel{color:var(--go-muted);font-size:10px;line-height:1.4}.ExYcEW_priceItemValue{color:var(--go-text);font-family:var(--go-number-font);font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;white-space:nowrap;font-weight:500;line-height:1.45}.ExYcEW_priceLine{color:color-mix(in srgb, var(--go-text) 82%, var(--go-muted));font-size:var(--go-fs-xs);font-variant-numeric:tabular-nums;line-height:1.5}.ExYcEW_priceFree{font-size:var(--go-fs-xs);color:var(--go-success);line-height:1.5}.ExYcEW_priceTier,.ExYcEW_priceNote{font-size:var(--go-fs-2xs);color:var(--go-muted);font-variant-numeric:tabular-nums;line-height:1.5}.ExYcEW_modalities{flex-wrap:wrap;gap:4px;display:flex}.ExYcEW_modality,.ExYcEW_modalityUpstream,.ExYcEW_modalityOff{border-radius:var(--go-radius-small);font-size:var(--go-fs-2xs);padding:2px 7px;line-height:1.5}.ExYcEW_modality{background:var(--go-surface-3);border:1px solid var(--go-border-subtle);color:var(--go-text)}.ExYcEW_modalityUpstream{background:color-mix(in srgb, var(--go-warning) 10%, var(--go-surface-2));border:1px dashed color-mix(in srgb, var(--go-warning) 48%, var(--go-border));color:var(--go-muted);cursor:help}.ExYcEW_modalityUpstream:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:1px}.ExYcEW_modalityOff{border:1px dashed var(--go-border);color:var(--go-muted);opacity:.72}.ExYcEW_newBadge{color:var(--go-accent);background:var(--go-accent-soft);font-size:var(--go-fs-2xs);border-radius:var(--go-radius-small);padding:1px 5px}.ExYcEW_modelChoice:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:-2px}@container (width<=440px){.ExYcEW_modelLayout,.ExYcEW_cardModelsPage .ExYcEW_modelLayout{flex:none;grid-template-rows:auto;grid-template-columns:minmax(0,1fr);max-height:none}.ExYcEW_modelList{border-right:0;border-bottom:1px solid var(--go-border);max-height:240px}.ExYcEW_modelDetails{max-height:460px}.ExYcEW_capacityGrid{grid-template-columns:minmax(0,1fr)}.ExYcEW_modelSearchRow>[type=search]{flex-basis:100%}}.ExYcEW_modelToolbar{flex-direction:column;gap:4px;display:flex}.ExYcEW_modelToolbarTop{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 12px;display:flex}.ExYcEW_modelTitleRow{flex-wrap:wrap;flex:none;align-items:center;gap:8px;display:flex}.ExYcEW_modelTitle{font-family:var(--go-display-font);letter-spacing:var(--go-display-tracking);font-size:20px;line-height:1.25;font-weight:var(--go-display-weight);color:var(--go-text);margin:0}.ExYcEW_modelCountPill{min-inline-size:26px;border:1px solid var(--go-border);background:var(--go-surface-sunken);height:20px;color:var(--go-muted);font-family:var(--go-number-font);font-size:var(--go-fs-2xs);border-radius:999px;justify-content:center;align-items:center;padding:0 7px;font-weight:500;line-height:1;display:inline-flex}.ExYcEW_modelSubtitle{color:var(--go-muted);font-size:var(--go-fs-2xs);margin:0;line-height:1.5}.ExYcEW_modelTools{flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:7px;margin-left:auto;display:flex;position:relative}.ExYcEW_modelSync{font-size:var(--go-fs-2xs);color:var(--go-muted);white-space:nowrap;align-items:center;gap:5px;margin-right:2px;line-height:18px;display:inline-flex}.ExYcEW_preferencesPopover{box-sizing:border-box;gap:0;width:min(310px,100%);max-width:100%;padding:8px}.ExYcEW_preferencePopoverRow{justify-content:space-between;align-items:flex-start;gap:14px;padding:8px 6px 10px;display:flex}.ExYcEW_preferencePopoverRow+.ExYcEW_preferencePopoverRow{border-top:1px solid var(--go-border-subtle)}.ExYcEW_preferencePopoverCopy{flex-direction:column;gap:3px;min-width:0;display:flex}.ExYcEW_preferencePopoverCopy strong{color:var(--go-text);font-size:var(--go-fs-xs);font-weight:600;line-height:1.45}.ExYcEW_preferencePopoverCopy span{color:var(--go-muted);font-size:var(--go-fs-2xs);line-height:1.5}@container (width<=440px){.ExYcEW_modelTools{justify-content:flex-start;width:100%;margin-left:0}}.ExYcEW_modelSync time{font-variant-numeric:tabular-nums;margin-left:2px}.ExYcEW_modelSyncDot{opacity:.6;background:currentColor;border-radius:50%;flex:none;width:5px;height:5px}.ExYcEW_modelSync[data-state=ready] .ExYcEW_modelSyncDot{background:var(--go-success);opacity:1}.ExYcEW_modelSync[data-state=failed]{color:var(--go-warning)}.ExYcEW_modelSync[data-state=loading] .ExYcEW_modelSyncDot{background:var(--go-accent);opacity:1}.ExYcEW_budgetCard{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface-sunken);padding:15px 15px 14px}.ExYcEW_budgetForm{flex-direction:column;gap:14px;min-width:0;display:flex}.ExYcEW_budgetHead{justify-content:space-between;align-items:center;gap:10px;display:flex}.ExYcEW_budgetTitle{font-size:var(--go-fs-sm);color:var(--go-text);margin:0;font-weight:600;line-height:1.4}.ExYcEW_budgetTags{flex-wrap:wrap;flex:none;justify-content:flex-end;align-items:center;gap:4px;display:flex}.ExYcEW_budgetGrid{flex-direction:column;gap:14px;display:flex}.ExYcEW_budgetField{flex-direction:column;gap:6px;min-width:0;display:flex}.ExYcEW_budgetFieldTop{justify-content:space-between;align-items:center;gap:8px;min-width:0;display:flex}.ExYcEW_budgetFieldLabelWrap{align-items:center;gap:5px;min-width:0;display:inline-flex}.ExYcEW_budgetFieldLabelWrap>label{font-size:var(--go-fs-xs);color:var(--go-text);font-weight:500;line-height:1.45}.ExYcEW_budgetFieldMeta{font-size:var(--go-fs-2xs);color:var(--go-muted);font-variant-numeric:tabular-nums;flex:none;line-height:1.4}.ExYcEW_budgetHelpBtn{border:1px solid var(--go-border-strong);background:var(--go-surface-2);width:16px;height:16px;color:var(--go-muted);font:inherit;cursor:help;border-radius:50%;place-items:center;padding:0;font-size:10px;font-weight:600;line-height:1;transition:border-color .12s,color .12s,background .12s;display:inline-grid}.ExYcEW_budgetHelpBtn:hover{border-color:var(--go-accent);color:var(--go-accent);background:var(--go-accent-soft)}.ExYcEW_budgetHelpBtn:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.ExYcEW_budgetInputBox{border:1px solid var(--go-border-strong);border-radius:var(--go-radius-control);background:var(--go-surface);align-items:center;height:36px;transition:border-color .12s,box-shadow .12s;display:flex}.ExYcEW_budgetInputBox:focus-within{border-color:var(--go-accent);box-shadow:0 0 0 2px var(--go-accent-soft)}.ExYcEW_budgetInputBox[data-invalid=true]{border-color:var(--go-danger);box-shadow:0 0 0 2px color-mix(in srgb, var(--go-danger) 18%, transparent)}.ExYcEW_budgetInputEl{width:0;min-width:0;height:100%;color:var(--go-text);font:inherit;font-size:var(--go-fs-xs);font-variant-numeric:tabular-nums;background:0 0;border:0;outline:none;flex:auto;padding:0 10px}.ExYcEW_budgetInputEl::placeholder{color:var(--go-muted-soft)}.ExYcEW_budgetInputEl:disabled{opacity:.6;cursor:default}.ExYcEW_budgetUnit{font-family:var(--go-number-font);font-size:var(--go-fs-2xs);color:var(--go-muted);user-select:none;flex:none;padding:0 10px 0 6px;font-weight:500}.ExYcEW_budgetPresets{flex-wrap:wrap;gap:5px;display:flex}.ExYcEW_budgetPresetChip{border:1px solid var(--go-border);border-radius:var(--go-radius-small);background:var(--go-surface-2);height:24px;color:var(--go-muted);font:inherit;font-size:var(--go-fs-2xs);font-variant-numeric:tabular-nums;cursor:pointer;padding:0 8px;line-height:1;transition:border-color .12s,background .12s,color .12s}.ExYcEW_budgetPresetChip:hover:not(:disabled){border-color:var(--go-border-strong);background:var(--go-surface-3);color:var(--go-text)}.ExYcEW_budgetPresetChip[aria-pressed=true]{border-color:color-mix(in srgb, var(--go-accent) 55%, var(--go-border));background:var(--go-accent-soft);color:var(--go-accent);font-weight:500}.ExYcEW_budgetPresetChip:disabled{opacity:.5;cursor:default}.ExYcEW_budgetPresetChip:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.ExYcEW_fieldError{color:var(--go-danger);font-size:var(--go-fs-2xs);margin:0;line-height:1.45}.ExYcEW_budgetTriggerNote{font-size:var(--go-fs-2xs);color:var(--go-muted-soft);margin:0;line-height:1.45}.ExYcEW_budgetActions{flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;padding-top:2px;display:flex}.ExYcEW_budgetReset{border-radius:var(--go-radius-small);color:var(--go-muted);font:inherit;font-size:var(--go-fs-xs);cursor:pointer;background:0 0;border:0;margin-right:auto;padding:4px 0;line-height:1.5}.ExYcEW_budgetReset:hover:not(:disabled){color:var(--go-text)}.ExYcEW_budgetReset:disabled{opacity:.5}.ExYcEW_budgetReset:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.ExYcEW_budgetSaved{font-size:var(--go-fs-xs);color:var(--go-success)}.ExYcEW_budgetSummary{border:1px solid var(--go-border);border-radius:var(--go-radius-option);background:var(--go-surface-sunken);flex-direction:column;gap:10px;padding:12px;display:flex}.ExYcEW_budgetSummaryHead{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;display:flex}.ExYcEW_budgetSummaryTitle{color:var(--go-text);font-size:var(--go-fs-xs);font-weight:600;line-height:1.4}.ExYcEW_budgetSummaryTag{flex:none}.ExYcEW_budgetSummaryGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;display:grid}.ExYcEW_budgetSummaryItem{flex-direction:column;gap:2px;min-width:0;display:flex}.ExYcEW_budgetSummaryLabel{color:var(--go-muted);font-size:var(--go-fs-2xs);line-height:1.4}.ExYcEW_budgetSummaryValue{min-width:0;color:var(--go-text);flex-wrap:wrap;align-items:baseline;gap:0 4px;display:flex}.ExYcEW_budgetSummaryValue strong{font-size:var(--go-fs-sm);font-variant-numeric:tabular-nums;overflow-wrap:anywhere;font-weight:600;line-height:1.35}.ExYcEW_budgetSummaryFoot{border-top:1px solid var(--go-border-subtle);color:var(--go-muted);font-size:var(--go-fs-2xs);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 10px;padding-top:9px;line-height:1.45;display:flex}.ExYcEW_budgetSummaryAction{border-radius:var(--go-radius-small);color:var(--go-accent);font:inherit;font-size:var(--go-fs-xs);white-space:nowrap;cursor:pointer;background:0 0;border:0;flex:none;align-items:center;gap:2px;padding:2px 0;font-weight:500;line-height:1.4;display:inline-flex}.ExYcEW_budgetSummaryAction:hover{text-decoration:underline}.ExYcEW_budgetSummaryAction:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}@container (width<=440px){.ExYcEW_budgetSummaryGrid{grid-template-columns:minmax(0,1fr)}.ExYcEW_modelDetailHeader{padding:14px 14px 10px}.ExYcEW_modelDetailTabs{padding:0 14px}.ExYcEW_modelDetailScroll{padding:12px 14px 16px}}");
		var Models_module_css_default = {
			"batchDismissBtn": "ExYcEW_batchDismissBtn",
			"batchUndo": "ExYcEW_batchUndo",
			"batchUndoActions": "ExYcEW_batchUndoActions",
			"batchUndoBtn": "ExYcEW_batchUndoBtn",
			"budgetActions": "ExYcEW_budgetActions",
			"budgetCard": "ExYcEW_budgetCard",
			"budgetField": "ExYcEW_budgetField",
			"budgetFieldLabelWrap": "ExYcEW_budgetFieldLabelWrap",
			"budgetFieldMeta": "ExYcEW_budgetFieldMeta",
			"budgetFieldTop": "ExYcEW_budgetFieldTop",
			"budgetForm": "ExYcEW_budgetForm",
			"budgetGrid": "ExYcEW_budgetGrid",
			"budgetHead": "ExYcEW_budgetHead",
			"budgetHelpBtn": "ExYcEW_budgetHelpBtn",
			"budgetInputBox": "ExYcEW_budgetInputBox",
			"budgetInputEl": "ExYcEW_budgetInputEl",
			"budgetPresetChip": "ExYcEW_budgetPresetChip",
			"budgetPresets": "ExYcEW_budgetPresets",
			"budgetReset": "ExYcEW_budgetReset",
			"budgetSaved": "ExYcEW_budgetSaved",
			"budgetSummary": "ExYcEW_budgetSummary",
			"budgetSummaryAction": "ExYcEW_budgetSummaryAction",
			"budgetSummaryFoot": "ExYcEW_budgetSummaryFoot",
			"budgetSummaryGrid": "ExYcEW_budgetSummaryGrid",
			"budgetSummaryHead": "ExYcEW_budgetSummaryHead",
			"budgetSummaryItem": "ExYcEW_budgetSummaryItem",
			"budgetSummaryLabel": "ExYcEW_budgetSummaryLabel",
			"budgetSummaryTag": "ExYcEW_budgetSummaryTag",
			"budgetSummaryTitle": "ExYcEW_budgetSummaryTitle",
			"budgetSummaryValue": "ExYcEW_budgetSummaryValue",
			"budgetTags": "ExYcEW_budgetTags",
			"budgetTitle": "ExYcEW_budgetTitle",
			"budgetTriggerNote": "ExYcEW_budgetTriggerNote",
			"budgetUnit": "ExYcEW_budgetUnit",
			"capacityCard": "ExYcEW_capacityCard",
			"capacityGrid": "ExYcEW_capacityGrid",
			"capacityUnit": "ExYcEW_capacityUnit",
			"capacityValue": "ExYcEW_capacityValue",
			"cardModelsPage": "ExYcEW_cardModelsPage",
			"detailSection": "ExYcEW_detailSection",
			"effortSelect": "ExYcEW_effortSelect",
			"fieldError": "ExYcEW_fieldError",
			"limitsEditor": "ExYcEW_limitsEditor",
			"limitsFoot": "ExYcEW_limitsFoot",
			"limitsFootNote": "ExYcEW_limitsFootNote",
			"limitsModelId": "ExYcEW_limitsModelId",
			"modalities": "ExYcEW_modalities",
			"modality": "ExYcEW_modality",
			"modalityOff": "ExYcEW_modalityOff",
			"modalityUpstream": "ExYcEW_modalityUpstream",
			"modelBatchTrigger": "ExYcEW_modelBatchTrigger",
			"modelChoice": "ExYcEW_modelChoice",
			"modelCountPill": "ExYcEW_modelCountPill",
			"modelDetailHeader": "ExYcEW_modelDetailHeader",
			"modelDetailScroll": "ExYcEW_modelDetailScroll",
			"modelDetailTab": "ExYcEW_modelDetailTab",
			"modelDetailTabs": "ExYcEW_modelDetailTabs",
			"modelDetails": "ExYcEW_modelDetails",
			"modelEffortBadge": "ExYcEW_modelEffortBadge",
			"modelHeading": "ExYcEW_modelHeading",
			"modelLayout": "ExYcEW_modelLayout",
			"modelList": "ExYcEW_modelList",
			"modelMeta": "ExYcEW_modelMeta",
			"modelMultiplier": "ExYcEW_modelMultiplier",
			"modelName": "ExYcEW_modelName",
			"modelPanel": "ExYcEW_modelPanel",
			"modelPopover": "ExYcEW_modelPopover",
			"modelPopoverTrigger": "ExYcEW_modelPopoverTrigger",
			"modelQuickFilter": "ExYcEW_modelQuickFilter",
			"modelQuickFilters": "ExYcEW_modelQuickFilters",
			"modelRow": "ExYcEW_modelRow",
			"modelRowMeta": "ExYcEW_modelRowMeta",
			"modelRowSelected": "ExYcEW_modelRowSelected",
			"modelSearchRow": "ExYcEW_modelSearchRow",
			"modelStatus": "ExYcEW_modelStatus",
			"modelStatusDot": "ExYcEW_modelStatusDot",
			"modelSubtitle": "ExYcEW_modelSubtitle",
			"modelSync": "ExYcEW_modelSync",
			"modelSyncDot": "ExYcEW_modelSyncDot",
			"modelTabFlag": "ExYcEW_modelTabFlag",
			"modelTabPanel": "ExYcEW_modelTabPanel",
			"modelTitle": "ExYcEW_modelTitle",
			"modelTitleRow": "ExYcEW_modelTitleRow",
			"modelToolbar": "ExYcEW_modelToolbar",
			"modelToolbarTop": "ExYcEW_modelToolbarTop",
			"modelTools": "ExYcEW_modelTools",
			"modelsBody": "ExYcEW_modelsBody",
			"newBadge": "ExYcEW_newBadge",
			"popoverCheck": "ExYcEW_popoverCheck",
			"popoverChevron": "ExYcEW_popoverChevron",
			"popoverChevronOpen": "ExYcEW_popoverChevronOpen",
			"popoverCount": "ExYcEW_popoverCount",
			"popoverDivider": "ExYcEW_popoverDivider",
			"popoverHint": "ExYcEW_popoverHint",
			"popoverItem": "ExYcEW_popoverItem",
			"popoverResetBtn": "ExYcEW_popoverResetBtn",
			"popoverSectionTitle": "ExYcEW_popoverSectionTitle",
			"popoverWrap": "ExYcEW_popoverWrap",
			"preferencePopoverCopy": "ExYcEW_preferencePopoverCopy",
			"preferencePopoverRow": "ExYcEW_preferencePopoverRow",
			"preferencesPopover": "ExYcEW_preferencesPopover",
			"preferencesWrap": "ExYcEW_preferencesWrap",
			"priceCard": "ExYcEW_priceCard",
			"priceFree": "ExYcEW_priceFree",
			"priceGrid": "ExYcEW_priceGrid",
			"priceItem": "ExYcEW_priceItem",
			"priceItemLabel": "ExYcEW_priceItemLabel",
			"priceItemValue": "ExYcEW_priceItemValue",
			"priceLabel": "ExYcEW_priceLabel",
			"priceLine": "ExYcEW_priceLine",
			"priceMultiplier": "ExYcEW_priceMultiplier",
			"priceNote": "ExYcEW_priceNote",
			"priceRates": "ExYcEW_priceRates",
			"priceTier": "ExYcEW_priceTier",
			"releaseDate": "ExYcEW_releaseDate",
			"sectionAside": "ExYcEW_sectionAside",
			"sectionHead": "ExYcEW_sectionHead",
			"sectionRule": "ExYcEW_sectionRule",
			"sectionTitle": "ExYcEW_sectionTitle",
			"stat": "ExYcEW_stat",
			"statLabel": "ExYcEW_statLabel"
		};
		// src/client/models/quota-badge.ts
		function resolveModelMultiplierBadge(input) {
			const { model, t, locale, nowMs = Date.now() } = input;
			const price = modelPriceMultiplier(model, nowMs);
			if (!price) return void 0;
			if (price.kind === "free") return {
				kind: "free",
				text: t("modelMultiplierFreeBadge"),
				lines: [t("modelMultiplierFreeTitle")],
				tone: "free"
			};
			const text = formatQuotaMultiplier(price.multiplier);
			if (!text) return void 0;
			const lines = [t("modelMultiplierTooltip", { rate: text })];
			if (model.goMonthlyUsage !== void 0) lines.push(t("modelMultiplierBasisNote", { allowance: formatUsdAmount(model.goMonthlyUsage, locale) }));
			if (price.peakFactor !== void 0) {
				const offPeak = formatQuotaMultiplier(price.base);
				const peak = formatQuotaMultiplier(price.base * price.peakFactor);
				lines.push(t(price.isPeak ? "modelMultiplierPeakActiveNote" : "modelMultiplierPeakScheduleNote", {
					factor: price.peakFactor,
					offPeak,
					peak
				}));
			}
			if (price.upcomingDateChange !== void 0) {
				const upcomingRate = price.unadjusted * price.upcomingDateChange.factor;
				lines.push(t("modelMultiplierDateChangeNote", {
					date: price.upcomingDateChange.date,
					factor: price.upcomingDateChange.factor,
					rate: upcomingRate === 0 ? t("modelMultiplierFreeBadge") : formatQuotaMultiplier(upcomingRate)
				}));
			}
			const firstTier = model.price?.tiers?.[0];
			if (firstTier) lines.push(t("modelMultiplierTierNote", { context: formatTokenCount(firstTier.inputTokensAbove, locale) }));
			return {
				kind: "go",
				text,
				lines,
				tone: price.isPeak ? "peak" : "normal"
			};
		}
		const MAX_DELAY_MS = 0x7fffffff;
		function nextUtcMidnightMs(nowMs) {
			const now = new Date(nowMs);
			return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
		}
		function useScheduledTransitionClock(schedules, includeUtcMidnight = false) {
			const [now, setNow] = (0, react.useState)(Date.now);
			const scheduleKey = JSON.stringify(schedules.filter(Boolean));
			(0, react.useEffect)(() => {
				let timer;
				const scheduleNext = (currentMs) => {
					const ruleNext = nextCatalogMultiplierTransitionMs(schedules, currentMs);
					const midnightNext = includeUtcMidnight ? nextUtcMidnightMs(currentMs) : void 0;
					const target = ruleNext !== void 0 && midnightNext !== void 0 ? Math.min(ruleNext, midnightNext) : ruleNext ?? midnightNext;
					if (target === void 0) return;
					const delay = Math.min(Math.max(100, target - currentMs + 50), MAX_DELAY_MS);
					timer = setTimeout(() => {
						const nextMs = Date.now();
						setNow(nextMs);
						scheduleNext(nextMs);
					}, delay);
				};
				const onVisible = () => {
					if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
					if (timer !== void 0) clearTimeout(timer);
					const nextMs = Date.now();
					setNow(nextMs);
					scheduleNext(nextMs);
				};
				scheduleNext(Date.now());
				if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisible);
				return () => {
					if (timer !== void 0) clearTimeout(timer);
					if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisible);
				};
			}, [scheduleKey, includeUtcMidnight]);
			return now;
		}
		// src/client/settings/ModelDetails.tsx
		const MODALITY_COPY = {
			text: "modalityText",
			image: "modalityImage",
			audio: "modalityAudio",
			video: "modalityVideo",
			pdf: "modalityPdf"
		};
		function ModelDetails({ model, t, locale, now, defaultEffort, effortDisabled = false, onDefaultEffort }) {
			const badge = resolveModelMultiplierBadge({
				model,
				nowMs: now,
				t,
				locale
			});
			const effortId = (0, react.useId)();
			const effortHintId = `${effortId}-hint`;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: Models_module_css_default.detailSection,
				"aria-label": t("modelCapabilitiesSection"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.sectionHead,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Models_module_css_default.sectionTitle,
								children: t("modelCapabilitiesSection")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Models_module_css_default.sectionRule,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Models_module_css_default.sectionAside,
								children: t("modelCatalogSpecs")
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Models_module_css_default.capacityGrid,
						children: ["contextWindow", "maxTokens"].map((field) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Models_module_css_default.capacityCard,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Models_module_css_default.statLabel,
								children: t(field === "contextWindow" ? "limitsContext" : "limitsOutput")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Models_module_css_default.capacityValue,
								children: model[field] === void 0 ? t("capacityMissing") : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: formatTokenCount(model[field], locale) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Models_module_css_default.capacityUnit,
									children: "tokens"
								})] })
							})]
						}, field))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.stat,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Models_module_css_default.statLabel,
							children: t("modalityLabel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Modalities, {
							model,
							t
						})]
					}),
					model.efforts && model.efforts.length > 0 && onDefaultEffort ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.stat,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
								htmlFor: effortId,
								className: Models_module_css_default.statLabel,
								children: t("modelDefaultEffortLabel")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
								id: effortId,
								name: "modelDefaultEffort",
								className: Models_module_css_default.effortSelect,
								value: defaultEffort ?? "",
								disabled: effortDisabled,
								"aria-describedby": effortHintId,
								onChange: (event) => {
									onDefaultEffort(event.target.value || void 0);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
									value: "",
									children: t("modelDefaultEffortProvider")
								}), model.efforts.map((level) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
									value: level,
									children: level
								}, level))]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								id: effortHintId,
								className: Models_module_css_default.priceNote,
								children: t("modelDefaultEffortHint")
							})
						]
					}) : null
				]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: Models_module_css_default.detailSection,
				"aria-label": t("modelPricingSection"),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: Models_module_css_default.sectionHead,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Models_module_css_default.sectionTitle,
						children: t("modelPricingSection")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Models_module_css_default.sectionRule,
						"aria-hidden": "true"
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: Models_module_css_default.priceCard,
					children: [badge?.kind === "go" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: Models_module_css_default.priceMultiplier,
						children: badge.lines.map((line, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: index === 0 ? Models_module_css_default.priceLine : Models_module_css_default.priceNote,
							children: line
						}, index))
					}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.priceRates,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Models_module_css_default.priceLabel,
							children: t("priceLabel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PriceDetails, {
							price: model.price,
							t,
							locale
						})]
					})]
				})]
			})] });
		}
		function Modalities({ model, t }) {
			const declared = model.inputModalities;
			if (declared === void 0 || declared.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: Section_module_css_default.hint,
				children: t("modalityUnknown")
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: Models_module_css_default.modalities,
				children: INPUT_MODALITIES.map((modality) => {
					const supported = declared.includes(modality);
					if (supported && !(modality === "text" || modality === "image")) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
						label: t("modalityUpstreamHint"),
						side: "bottom",
						maxWidth: 260,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Models_module_css_default.modalityUpstream,
							"data-state": "upstream",
							tabIndex: 0,
							children: t(MODALITY_COPY[modality])
						})
					}, modality);
					return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: supported ? Models_module_css_default.modality : Models_module_css_default.modalityOff,
						"data-state": supported ? "forwarded" : "unsupported",
						children: t(MODALITY_COPY[modality])
					}, modality);
				})
			});
		}
		function priceRates(rates, t, locale) {
			const parts = [`${t("priceInput")} ${formatTokenPrice(rates.input, locale)}`, `${t("priceOutput")} ${formatTokenPrice(rates.output, locale)}`];
			if (rates.cacheRead > 0) parts.push(`${t("priceCacheRead")} ${formatTokenPrice(rates.cacheRead, locale)}`);
			if (rates.cacheWrite > 0) parts.push(`${t("priceCacheWrite")} ${formatTokenPrice(rates.cacheWrite, locale)}`);
			return parts.join(" · ");
		}
		function PriceItem({ label, value }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Models_module_css_default.priceItem,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: Models_module_css_default.priceItemLabel,
					children: label
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
					className: Models_module_css_default.priceItemValue,
					children: value
				})]
			});
		}
		function PriceDetails({ price, t, locale }) {
			if (price === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: Models_module_css_default.priceNote,
				children: t("priceUnpublished")
			});
			if (isFreePrice(price)) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: Models_module_css_default.priceFree,
				children: t("priceFree")
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: Models_module_css_default.priceGrid,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PriceItem, {
							label: t("priceInput"),
							value: formatTokenPrice(price.input, locale)
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PriceItem, {
							label: t("priceOutput"),
							value: formatTokenPrice(price.output, locale)
						}),
						price.cacheRead > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PriceItem, {
							label: t("priceCacheRead"),
							value: formatTokenPrice(price.cacheRead, locale)
						}) : null,
						price.cacheWrite > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PriceItem, {
							label: t("priceCacheWrite"),
							value: formatTokenPrice(price.cacheWrite, locale)
						}) : null
					]
				}),
				(price.tiers ?? []).map((tier) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: Models_module_css_default.priceTier,
					children: t("priceTier", {
						context: formatTokenCount(tier.inputTokensAbove, locale),
						rates: priceRates(tier, t, locale)
					})
				}, tier.inputTokensAbove)),
				price.multipliers ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: Models_module_css_default.priceNote,
					children: t("priceMultiplier")
				}) : null
			] });
		}
		// src/client/settings/ModelBudget.tsx
		const CONTEXT_PRESET_K = [
			64,
			128,
			200,
			256,
			512
		];
		function contextTokensToKInput(tokens) {
			if (tokens === void 0) return "";
			return String(Number((tokens / 1e3).toFixed(3)));
		}
		function parseContextKInput(raw) {
			const trimmed = raw.trim();
			if (trimmed === "") return { kind: "empty" };
			const unitMatch = /^(.*?)\s*([kKmM])?$/.exec(trimmed);
			if (!unitMatch) return { kind: "invalid" };
			const numberPart = unitMatch[1].trim();
			const unitSuffix = unitMatch[2]?.toLowerCase();
			const grouped = /^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(numberPart);
			const plain = /^\d+(?:\.\d+)?$/.test(numberPart);
			if (!grouped && !plain) return { kind: "invalid" };
			const normalized = grouped ? numberPart.replaceAll(",", "") : numberPart;
			const value = Number(normalized);
			if (!Number.isFinite(value) || value <= 0) return { kind: "invalid" };
			if (unitSuffix === void 0 && value >= 8192) {
				const rawTokens = Math.round(value);
				return {
					kind: "unit-hint",
					rawTokens,
					suggestedK: contextTokensToKInput(rawTokens)
				};
			}
			const tokens = Math.round(value * (unitSuffix === "m" ? 1e6 : 1e3));
			if (!Number.isSafeInteger(tokens) || tokens <= 0) return { kind: "invalid" };
			return {
				kind: "valid",
				tokens
			};
		}
		function ModelBudgetSummary({ model, contextWindow, overridden, dirty, onEdit, t, locale }) {
			const effectiveContext = effectiveContextWindow(model.contextWindow, contextWindow);
			const summary = dirty ? t("modelBudgetSummaryDirty") : overridden ? t("modelBudgetSummarySaved") : t("modelBudgetSummaryDefault");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: Models_module_css_default.budgetSummary,
				"aria-label": t("modelCurrentBudget"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.budgetSummaryHead,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Models_module_css_default.budgetSummaryTitle,
							children: t("modelCurrentBudget")
						}), dirty ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
							tone: "warning",
							className: Models_module_css_default.budgetSummaryTag,
							children: t("modelBudgetUnsaved")
						}) : overridden ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
							tone: "neutral",
							className: Models_module_css_default.budgetSummaryTag,
							children: t("overridden")
						}) : null]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.budgetSummaryGrid,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Models_module_css_default.budgetSummaryItem,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Models_module_css_default.budgetSummaryLabel,
								children: t("modelBudgetContextLabel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Models_module_css_default.budgetSummaryValue,
								title: effectiveContext === void 0 ? void 0 : `${formatTokenCount(effectiveContext, locale)} tokens`,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: effectiveContext === void 0 ? t("capacityMissing") : formatContextK(effectiveContext, locale) })
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Models_module_css_default.budgetSummaryItem,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Models_module_css_default.budgetSummaryLabel,
								children: t("modelBudgetCatalogLimit")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: Models_module_css_default.budgetSummaryValue,
								title: model.contextWindow === void 0 ? void 0 : `${formatTokenCount(model.contextWindow, locale)} tokens`,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: model.contextWindow === void 0 ? t("capacityMissing") : formatContextK(model.contextWindow, locale) })
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.budgetSummaryFoot,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: summary }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: Models_module_css_default.budgetSummaryAction,
							onClick: onEdit,
							children: [dirty ? t("modelBudgetContinue") : t("modelBudgetAdjust"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronRightOutlineRegular, { size: 14 })]
						})]
					})
				]
			});
		}
		function ModelBudget({ model, contextWindow, disabled, busy, onSetContextWindow, onDirtyChange, t, locale }) {
			const savedContextText = contextTokensToKInput(contextWindow);
			const [contextText, setContextText] = (0, react.useState)(savedContextText);
			const [saving, setSaving] = (0, react.useState)(false);
			const [notice, setNotice] = (0, react.useState)();
			const [error, setError] = (0, react.useState)();
			const mountedRef = (0, react.useRef)(true);
			const prevModelRef = (0, react.useRef)(model.id);
			const prevSavedContextRef = (0, react.useRef)(savedContextText);
			(0, react.useEffect)(() => {
				mountedRef.current = true;
				return () => {
					mountedRef.current = false;
				};
			}, []);
			(0, react.useEffect)(() => {
				if (prevModelRef.current !== model.id) {
					prevModelRef.current = model.id;
					prevSavedContextRef.current = savedContextText;
					setContextText(savedContextText);
					setSaving(false);
					setNotice(void 0);
					setError(void 0);
					return;
				}
				if (savedContextText !== prevSavedContextRef.current) {
					const wasClean = contextText === prevSavedContextRef.current;
					prevSavedContextRef.current = savedContextText;
					if (wasClean) setContextText(savedContextText);
				}
			}, [
				model.id,
				savedContextText,
				contextText
			]);
			const parsedContext = parseContextKInput(contextText);
			const minContext = minCustomContextWindow(model.contextWindow);
			const contextNumber = parsedContext.kind === "valid" ? parsedContext.tokens : void 0;
			const draftDirty = parsedContext.kind === "invalid" || parsedContext.kind === "unit-hint" || (parsedContext.kind === "empty" ? contextWindow !== void 0 : parsedContext.tokens !== contextWindow);
			const workBusy = busy || saving;
			(0, react.useEffect)(() => {
				onDirtyChange?.(draftDirty);
			}, [draftDirty, onDirtyChange]);
			let contextError;
			if (parsedContext.kind === "invalid") contextError = t("modelBudgetContextInvalid");
			else if (parsedContext.kind === "unit-hint") contextError = t("modelBudgetContextUnitHint", {
				suggested: parsedContext.suggestedK,
				tokens: formatTokenCount(parsedContext.rawTokens, locale)
			});
			else if (contextNumber !== void 0) {
				if (contextNumber < minContext) contextError = t("modelBudgetContextBelowMin", {
					value: formatContextKCeil(minContext, locale),
					tokens: formatTokenCount(minContext, locale)
				});
				else if (model.contextWindow !== void 0 && contextNumber > model.contextWindow) contextError = t("modelBudgetContextAboveCatalog", { value: formatContextKFloor(model.contextWindow, locale) });
			}
			const hasOverride = contextWindow !== void 0;
			const canSave = !disabled && !workBusy && draftDirty && contextError === void 0;
			const canReset = !disabled && !workBusy && (hasOverride || draftDirty);
			const changeContext = (next) => {
				setContextText(next);
				setNotice(void 0);
				setError(void 0);
			};
			const save = async () => {
				if (!canSave) return;
				const nextValue = parsedContext.kind === "empty" ? null : parsedContext.kind === "valid" ? parsedContext.tokens : void 0;
				if (nextValue === void 0) return;
				setSaving(true);
				setNotice(void 0);
				setError(void 0);
				try {
					const accepted = await onSetContextWindow(nextValue);
					if (!mountedRef.current) return;
					if (accepted) {
						setContextText(nextValue === null ? "" : contextTokensToKInput(nextValue));
						setNotice(nextValue === null ? t("modelBudgetResetDone") : t("modelBudgetSaved"));
					} else setError(t("modelBudgetSaveFailed"));
				} catch {
					if (mountedRef.current) setError(t("modelBudgetSaveFailed"));
				} finally {
					if (mountedRef.current) setSaving(false);
				}
			};
			const reset = async () => {
				if (!canReset) return;
				if (!hasOverride) {
					setContextText("");
					setNotice(void 0);
					setError(void 0);
					return;
				}
				setSaving(true);
				setNotice(void 0);
				setError(void 0);
				try {
					const accepted = await onSetContextWindow(null);
					if (!mountedRef.current) return;
					if (accepted) {
						setContextText("");
						setNotice(t("modelBudgetResetDone"));
					} else setError(t("modelBudgetSaveFailed"));
				} catch {
					if (mountedRef.current) setError(t("modelBudgetSaveFailed"));
				} finally {
					if (mountedRef.current) setSaving(false);
				}
			};
			const titleId = (0, react.useId)();
			const contextId = (0, react.useId)();
			const contextPresets = CONTEXT_PRESET_K.filter((k) => {
				const tokens = k * 1e3;
				if (tokens < minContext) return false;
				if (model.contextWindow !== void 0 && tokens >= model.contextWindow) return false;
				return true;
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
				className: Models_module_css_default.budgetCard,
				"aria-labelledby": titleId,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
					className: Models_module_css_default.budgetForm,
					noValidate: true,
					onSubmit: (event) => {
						event.preventDefault();
						save();
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Models_module_css_default.budgetHead,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
								id: titleId,
								className: Models_module_css_default.budgetTitle,
								children: t("modelBudgetTitle")
							}), draftDirty || hasOverride ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Models_module_css_default.budgetTags,
								children: [draftDirty ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
									tone: "warning",
									children: t("modelBudgetUnsaved")
								}) : null, hasOverride ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
									tone: "neutral",
									children: t("overridden")
								}) : null]
							}) : null]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Models_module_css_default.budgetGrid,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Models_module_css_default.budgetField,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: Models_module_css_default.budgetFieldTop,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: Models_module_css_default.budgetFieldLabelWrap,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
												htmlFor: contextId,
												children: t("modelBudgetContextLabel")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
												label: t("modelBudgetContextHint"),
												side: "top",
												maxWidth: 260,
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: Models_module_css_default.budgetHelpBtn,
													"aria-label": t("modelBudgetContextHelpAria"),
													children: "?"
												})
											})]
										}), model.contextWindow !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Models_module_css_default.budgetFieldMeta,
											title: `${formatTokenCount(model.contextWindow, locale)} tokens`,
											children: t("modelBudgetContextCap", { value: formatContextKFloor(model.contextWindow, locale) })
										}) : null]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: Models_module_css_default.budgetInputBox,
										"data-invalid": contextError ? "true" : void 0,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											id: contextId,
											className: Models_module_css_default.budgetInputEl,
											type: "text",
											inputMode: "decimal",
											autoComplete: "off",
											autoCorrect: "off",
											autoCapitalize: "none",
											spellCheck: false,
											value: contextText,
											placeholder: model.contextWindow === void 0 ? t("capacityMissing") : t("modelBudgetContextPlaceholder", { value: formatContextKPlaceholder(model.contextWindow) }),
											disabled: disabled || workBusy,
											"aria-invalid": contextError ? true : void 0,
											onChange: (event) => {
												changeContext(event.target.value);
											}
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Models_module_css_default.budgetUnit,
											"aria-hidden": "true",
											children: "K"
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: Models_module_css_default.budgetPresets,
										role: "group",
										"aria-label": t("modelBudgetContextPresetsAria"),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: Models_module_css_default.budgetPresetChip,
											"aria-pressed": parsedContext.kind === "empty",
											disabled: disabled || workBusy,
											onClick: () => {
												changeContext("");
											},
											children: t("modelBudgetPresetDefault")
										}), contextPresets.map((k) => {
											const tokens = k * 1e3;
											return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												className: Models_module_css_default.budgetPresetChip,
												"aria-pressed": parsedContext.kind === "valid" && parsedContext.tokens === tokens,
												disabled: disabled || workBusy,
												onClick: () => {
													changeContext(String(k));
												},
												children: [k, "K"]
											}, k);
										})]
									}),
									contextError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: Models_module_css_default.fieldError,
										role: "alert",
										children: contextError
									}) : null
								]
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: Models_module_css_default.budgetTriggerNote,
							children: t("modelBudgetCompactionNote")
						}),
						error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: Models_module_css_default.fieldError,
							role: "alert",
							children: error
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Models_module_css_default.budgetActions,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: Models_module_css_default.budgetReset,
									"aria-label": t("modelBudgetResetAria"),
									disabled: !canReset,
									onClick: () => {
										reset();
									},
									children: t("modelBudgetReset")
								}),
								notice ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Models_module_css_default.budgetSaved,
									role: "status",
									children: notice
								}) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "outline",
									size: "sm",
									type: "submit",
									disabled: !canSave,
									children: saving ? t("saving") : t("modelBudgetSave")
								})
							]
						})
					]
				})
			});
		}
		// src/client/settings/model-filter.ts
		const MODEL_ATTRIBUTE_FILTERS = [
			"new",
			"deprecated",
			"customized"
		];
		function emptyModelFilters() {
			return {
				visibility: "all",
				attributes: /* @__PURE__ */ new Set()
			};
		}
		function hasModelBudgetOverride(modelId, contextWindows) {
			return ownEntry(contextWindows, modelId) !== void 0;
		}
		function isModelCustomized(model, contextWindows, modelDefaultEffort) {
			return hasModelBudgetOverride(model.id, contextWindows) || modelDefaultEffortOf(model, { modelDefaultEffort }) !== void 0;
		}
		function matchesQuery(model, normalizedQuery) {
			return `${model.name ?? ""} ${model.id}`.toLocaleLowerCase().includes(normalizedQuery);
		}
		function matchesVisibility(model, visibility, enabledModels) {
			return visibility === "all" || visibility === "enabled" && enabledModels.has(model) || visibility === "disabled" && !enabledModels.has(model);
		}
		function matchesAttribute(model, attribute, now, customizedModelIds) {
			return attribute === "new" ? isNewModel(model, now) : attribute === "deprecated" ? model.deprecated === true : customizedModelIds.has(model.id);
		}
		function filterModels(input) {
			const normalizedQuery = input.query.trim().toLocaleLowerCase();
			return input.all.filter((model) => matchesQuery(model, normalizedQuery) && matchesVisibility(model, input.filters.visibility, input.enabledModels) && MODEL_ATTRIBUTE_FILTERS.every((attribute) => !input.filters.attributes.has(attribute) || matchesAttribute(model, attribute, input.now, input.customizedModelIds)));
		}
		function filterAndSortModels(input) {
			const filtered = filterModels(input);
			if (input.sortMode === "default") return filtered;
			if (input.sortMode === "context") return filtered.sort((a, b) => (b.contextWindow ?? 0) - (a.contextWindow ?? 0));
			if (input.sortMode === "release") return filtered.sort((a, b) => (b.releaseDate ?? "").localeCompare(a.releaseDate ?? ""));
			const rateOf = (entry) => {
				const price = modelPriceMultiplier(entry, input.now);
				if (!price) return Number.POSITIVE_INFINITY;
				return price.kind === "free" ? 0 : price.multiplier;
			};
			return filtered.sort((a, b) => rateOf(a) - rateOf(b));
		}
		function modelFilterCounts(input) {
			const normalizedQuery = input.query.trim().toLocaleLowerCase();
			const count = (visibility, attributes) => input.all.filter((model) => matchesQuery(model, normalizedQuery) && matchesVisibility(model, visibility, input.enabledModels) && MODEL_ATTRIBUTE_FILTERS.every((attribute) => !attributes.has(attribute) || matchesAttribute(model, attribute, input.now, input.customizedModelIds))).length;
			const withAttribute = (attribute) => {
				const attributes = new Set(input.filters.attributes);
				attributes.add(attribute);
				return attributes;
			};
			return {
				visibility: {
					all: count("all", input.filters.attributes),
					enabled: count("enabled", input.filters.attributes),
					disabled: count("disabled", input.filters.attributes)
				},
				attributes: {
					new: count(input.filters.visibility, withAttribute("new")),
					deprecated: count(input.filters.visibility, withAttribute("deprecated")),
					customized: count(input.filters.visibility, withAttribute("customized"))
				}
			};
		}
		// src/client/settings/ModelEditor.tsx
		const VISIBILITY_FILTERS = [
			"all",
			"enabled",
			"disabled"
		];
		const VISIBILITY_LABEL_KEYS = {
			all: "filterAll",
			enabled: "filterEnabled",
			disabled: "filterDisabled"
		};
		const ATTRIBUTE_LABEL_KEYS = {
			new: "filterNew",
			deprecated: "filterDeprecated",
			customized: "filterCustomized"
		};
		function useDisclosurePopover(open, onClose, onEscape) {
			const wrapRef = (0, react.useRef)(null);
			const triggerRef = (0, react.useRef)(null);
			const closeRef = (0, react.useRef)(onClose);
			const escapeRef = (0, react.useRef)(onEscape);
			closeRef.current = onClose;
			escapeRef.current = onEscape;
			(0, react.useEffect)(() => {
				if (!open) return;
				const onPointerDown = (event) => {
					if (wrapRef.current && !wrapRef.current.contains(event.target)) closeRef.current();
				};
				const onKeyDown = (event) => {
					if (event.defaultPrevented || event.key !== "Escape") return;
					if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
					event.preventDefault();
					event.stopPropagation();
					if (escapeRef.current) {
						if (escapeRef.current() === true) return;
					} else closeRef.current();
					triggerRef.current?.focus();
				};
				document.addEventListener("mousedown", onPointerDown);
				document.addEventListener("keydown", onKeyDown, { capture: true });
				return () => {
					document.removeEventListener("mousedown", onPointerDown);
					document.removeEventListener("keydown", onKeyDown, { capture: true });
				};
			}, [open]);
			return {
				wrapRef,
				triggerRef
			};
		}
		function ModelEditor({ enabledModels, t, locale, disabled, visibilitySaving, onModelEnabled, view, modelDefaultEffort, contextWindows, budgetBusy, onModelDefaultEffort, onSetContextWindow }) {
			const { all, entries, counts, now, query, setQuery, filters, setFilters, sortMode, setSortMode, batchUndo, setBatchUndo } = view;
			const [filterMenuOpen, setFilterMenuOpen] = (0, react.useState)(false);
			const [selected, setSelected] = (0, react.useState)();
			const [detailTab, setDetailTab] = (0, react.useState)("overview");
			const [budgetDirty, setBudgetDirty] = (0, react.useState)(false);
			const filterPopover = useDisclosurePopover(filterMenuOpen, () => {
				setFilterMenuOpen(false);
			});
			const normalized = query.trim().toLocaleLowerCase();
			const model = entries.find((entry) => entry.id === selected) ?? entries[0];
			const listRef = (0, react.useRef)(null);
			const detailScrollRef = (0, react.useRef)(null);
			const overviewTabRef = (0, react.useRef)(null);
			const budgetTabRef = (0, react.useRef)(null);
			const selectedModelId = model?.id;
			(0, react.useEffect)(() => {
				if (listRef.current && listRef.current.scrollTop > 0) listRef.current.scrollTop = 0;
			}, [
				filters,
				sortMode,
				normalized
			]);
			(0, react.useEffect)(() => {
				if (detailScrollRef.current && detailScrollRef.current.scrollTop > 0) detailScrollRef.current.scrollTop = 0;
			}, [selectedModelId, detailTab]);
			(0, react.useEffect)(() => {
				setBudgetDirty(false);
			}, [selectedModelId]);
			const visibilityDisabled = disabled || visibilitySaving;
			const isCustomized = (entry) => isModelCustomized(entry, contextWindows, modelDefaultEffort);
			const badges = (entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				entry.configurationMissing ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
					tone: "warning",
					children: t("configurationMissing")
				}) : null,
				isCustomized(entry) ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
					tone: "neutral",
					children: t("overridden")
				}) : null,
				isNewModel(entry, now) ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: Models_module_css_default.newBadge,
					title: t("newHint"),
					children: t("newBadge")
				}) : null,
				entry.deprecated ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
					tone: "warning",
					children: t("deprecatedBadge")
				}) : null
			] });
			const activeAttributes = MODEL_ATTRIBUTE_FILTERS.filter((attribute) => filters.attributes.has(attribute));
			const activeAttributeLabels = activeAttributes.map((attribute) => t(ATTRIBUTE_LABEL_KEYS[attribute]));
			const activeSortShort = sortMode === "default" ? void 0 : t(`modelSortShort_${sortMode}`);
			const filterSortActive = activeAttributes.length > 0 || sortMode !== "default";
			const filterSummary = activeAttributes.length === 0 ? void 0 : activeAttributes.length === 1 ? activeAttributeLabels[0] : `${activeAttributeLabels[0]} +${activeAttributes.length - 1}`;
			const fullFilterSortSummary = [...activeAttributeLabels, activeSortShort].filter(Boolean).join(" · ");
			const filterSortText = filterSortActive ? [filterSummary, activeSortShort].filter(Boolean).join(" · ") : t("modelsFilterSortBtn");
			const filterSortLabel = filterSortActive ? `${t("modelsFilterSortLabel")}: ${fullFilterSortSummary}` : t("modelsFilterSortLabel");
			const detailBudgetCustomized = Boolean(model && hasModelBudgetOverride(model.id, contextWindows));
			const budgetTabFlag = budgetDirty ? t("modelBudgetUnsaved") : detailBudgetCustomized ? t("overridden") : void 0;
			const toggleAttribute = (attribute) => {
				setFilters((current) => {
					const attributes = new Set(current.attributes);
					if (attributes.has(attribute)) attributes.delete(attribute);
					else attributes.add(attribute);
					return {
						...current,
						attributes
					};
				});
			};
			const sortOptions = [
				["default", "modelSortDefault"],
				["multiplier", "modelSortMultiplier"],
				["context", "modelSortContext"],
				["release", "modelSortRelease"]
			];
			const onDetailTabKeyDown = (event) => {
				if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
				let next;
				if (event.key === "ArrowLeft" || event.key === "ArrowRight") next = detailTab === "overview" ? "budget" : "overview";
				else if (event.key === "Home") next = "overview";
				else if (event.key === "End") next = "budget";
				if (next === void 0) return;
				event.preventDefault();
				setDetailTab(next);
				(next === "overview" ? overviewTabRef.current : budgetTabRef.current)?.focus();
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Models_module_css_default.limitsEditor,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.modelSearchRow,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
								className: Section_module_css_default.visuallyHidden,
								htmlFor: "opencode-go-model-filter",
								children: t("limitsFilterLabel")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								id: "opencode-go-model-filter",
								className: Section_module_css_default.input,
								type: "search",
								autoComplete: "off",
								placeholder: t("limitsFilterPlaceholder"),
								value: query,
								onChange: (event) => {
									setQuery(event.target.value);
								}
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Models_module_css_default.modelQuickFilters,
								role: "group",
								"aria-label": t("filterLabel"),
								children: VISIBILITY_FILTERS.map((key) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: Models_module_css_default.modelQuickFilter,
									"aria-pressed": filters.visibility === key,
									onClick: () => {
										setFilters((current) => current.visibility === key ? current : {
											...current,
											visibility: key
										});
									},
									children: [
										t(VISIBILITY_LABEL_KEYS[key]),
										" ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: counts.visibility[key] })
									]
								}, key))
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								ref: filterPopover.wrapRef,
								className: Models_module_css_default.popoverWrap,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									ref: filterPopover.triggerRef,
									type: "button",
									className: Models_module_css_default.modelPopoverTrigger,
									"data-active": filterSortActive ? "true" : void 0,
									"aria-expanded": filterMenuOpen,
									"aria-controls": "opencode-go-model-filter-menu",
									"aria-label": filterSortLabel,
									title: fullFilterSortSummary || t("modelsFilterSortBtn"),
									onClick: () => {
										setFilterMenuOpen((open) => !open);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: filterSortText }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronDownOutlineRegular, { className: filterMenuOpen ? Models_module_css_default.popoverChevronOpen : Models_module_css_default.popoverChevron })]
								}), filterMenuOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									id: "opencode-go-model-filter-menu",
									className: Models_module_css_default.modelPopover,
									role: "group",
									"aria-label": t("modelsFilterSortLabel"),
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: Models_module_css_default.popoverSectionTitle,
											children: t("modelsMoreFiltersHeading")
										}),
										MODEL_ATTRIBUTE_FILTERS.map((attribute) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
											type: "button",
											className: Models_module_css_default.popoverItem,
											"aria-pressed": filters.attributes.has(attribute),
											"aria-label": `${t(ATTRIBUTE_LABEL_KEYS[attribute])} ${counts.attributes[attribute]}`,
											title: attribute === "customized" ? t("filterCustomizedHint") : void 0,
											onClick: () => {
												toggleAttribute(attribute);
											},
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(ATTRIBUTE_LABEL_KEYS[attribute]) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: Models_module_css_default.popoverCount,
												children: counts.attributes[attribute]
											})]
										}, attribute)),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("hr", { className: Models_module_css_default.popoverDivider }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: Models_module_css_default.popoverSectionTitle,
											children: t("modelSortLabel")
										}),
										sortOptions.map(([mode, labelKey]) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
											type: "button",
											className: Models_module_css_default.popoverItem,
											"aria-pressed": sortMode === mode,
											onClick: () => {
												setSortMode(mode);
												setFilterMenuOpen(false);
											},
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(labelKey) }), sortMode === mode ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: Models_module_css_default.popoverCheck,
												"aria-hidden": "true",
												children: "✓"
											}) : null]
										}, mode)),
										filterSortActive ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("hr", { className: Models_module_css_default.popoverDivider }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: Models_module_css_default.popoverResetBtn,
											onClick: () => {
												setFilters(emptyModelFilters());
												setSortMode("default");
												setFilterMenuOpen(false);
											},
											children: t("modelsResetFilterSort")
										})] }) : null
									]
								}) : null]
							})
						]
					}),
					batchUndo ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.batchUndo,
						role: "status",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(batchUndo.action === "enable" ? "modelsBatchEnabled" : "modelsBatchDisabled", { count: batchUndo.count }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Models_module_css_default.batchUndoActions,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: Models_module_css_default.batchUndoBtn,
								disabled: visibilityDisabled,
								onClick: async () => {
									if (await onModelEnabled(batchUndo.keys, batchUndo.restoreTo)) setBatchUndo(null);
								},
								children: t("modelsBatchUndo")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: Models_module_css_default.batchDismissBtn,
								"aria-label": t("modelsBatchDismiss"),
								onClick: () => {
									setBatchUndo(null);
								},
								children: "×"
							})]
						})]
					}) : null,
					model ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.modelLayout,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							ref: listRef,
							className: Models_module_css_default.modelList,
							role: "group",
							"aria-label": t("modelsLabel"),
							children: entries.map((entry) => {
								const multiplierBadge = resolveModelMultiplierBadge({
									model: entry,
									t,
									locale,
									nowMs: now
								});
								const configuredEffort = modelDefaultEffortOf(entry, { modelDefaultEffort });
								const hasBadges = Boolean(entry.configurationMissing || isNewModel(entry, now) || entry.deprecated || isCustomized(entry));
								const hasRowMeta = Boolean(multiplierBadge || configuredEffort || hasBadges);
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: entry.id === model.id ? `${Models_module_css_default.modelRow} ${Models_module_css_default.modelRowSelected}` : Models_module_css_default.modelRow,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: Models_module_css_default.modelChoice,
										"aria-pressed": entry.id === model.id,
										onClick: () => {
											setSelected(entry.id);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Models_module_css_default.modelName,
											children: entry.name ?? entry.id
										}), hasRowMeta ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [" ", /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: Models_module_css_default.modelRowMeta,
											children: [
												multiplierBadge ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
													label: multiplierBadge.lines.join("\n"),
													side: "left",
													maxWidth: 280,
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: Models_module_css_default.modelMultiplier,
														"data-tone": multiplierBadge.tone,
														children: multiplierBadge.text
													})
												}) : null,
												configuredEffort ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: Models_module_css_default.modelEffortBadge,
													title: t("modelDefaultEffortBadgeTitle", { effort: configuredEffort }),
													children: configuredEffort
												}) : null,
												hasBadges ? badges(entry) : null
											]
										})] }) : null]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
										label: t("modelVisibleLabel", { name: entry.name ?? entry.id }),
										checked: enabledModels.has(entry),
										disabled: visibilityDisabled || entry.configurationMissing,
										onChange: (enabled) => {
											onModelEnabled(entry.id, enabled);
										}
									})]
								}, entry.id);
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: Models_module_css_default.modelDetails,
							"aria-label": t("modelDetails"),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Models_module_css_default.modelDetailHeader,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Models_module_css_default.modelHeading,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: model.name ?? model.id }), badges(model)]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Models_module_css_default.modelMeta,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
											className: Models_module_css_default.limitsModelId,
											translate: "no",
											children: model.id
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: Models_module_css_default.modelStatus,
											"data-on": enabledModels.has(model) ? "true" : "false",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: Models_module_css_default.modelStatusDot,
												"aria-hidden": "true"
											}), enabledModels.has(model) ? t("modelStatusEnabled") : t("modelStatusDisabled")]
										}),
										model.releaseDate ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Models_module_css_default.releaseDate,
											title: t("releaseSource", { date: model.releaseDate }),
											children: model.releaseDate
										}) : null
									]
								})]
							}), model.configurationMissing ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								ref: detailScrollRef,
								className: Models_module_css_default.modelDetailScroll,
								"data-model-detail-scroll": true,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: Section_module_css_default.hint,
									children: t("configurationMissingHint")
								})
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Models_module_css_default.modelDetailTabs,
								role: "tablist",
								"aria-label": t("modelDetailsTabsLabel"),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									ref: overviewTabRef,
									type: "button",
									role: "tab",
									id: "opencode-go-model-overview-tab",
									className: Models_module_css_default.modelDetailTab,
									"aria-selected": detailTab === "overview",
									"aria-controls": "opencode-go-model-overview-panel",
									"aria-label": t("modelTabOverviewLabel"),
									tabIndex: detailTab === "overview" ? 0 : -1,
									onKeyDown: onDetailTabKeyDown,
									onClick: () => {
										setDetailTab("overview");
									},
									children: t("modelTabOverview")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									ref: budgetTabRef,
									type: "button",
									role: "tab",
									id: "opencode-go-model-budget-tab",
									className: Models_module_css_default.modelDetailTab,
									"aria-selected": detailTab === "budget",
									"aria-controls": "opencode-go-model-budget-panel",
									"aria-label": t("modelTabBudgetLabel"),
									tabIndex: detailTab === "budget" ? 0 : -1,
									"aria-describedby": budgetTabFlag ? "opencode-go-model-budget-status" : void 0,
									onKeyDown: onDetailTabKeyDown,
									onClick: () => {
										setDetailTab("budget");
									},
									children: [t("modelTabBudget"), budgetTabFlag ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										id: "opencode-go-model-budget-status",
										className: Models_module_css_default.modelTabFlag,
										"data-state": budgetDirty ? "dirty" : "custom",
										children: budgetTabFlag
									}) : null]
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								ref: detailScrollRef,
								className: Models_module_css_default.modelDetailScroll,
								"data-model-detail-scroll": true,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									id: "opencode-go-model-overview-panel",
									role: "tabpanel",
									className: Models_module_css_default.modelTabPanel,
									"aria-labelledby": "opencode-go-model-overview-tab",
									hidden: detailTab !== "overview",
									children: [
										model.deprecated ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: Section_module_css_default.hint,
											children: t("deprecatedHint")
										}) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelDetails, {
											model,
											t,
											locale,
											now,
											defaultEffort: modelDefaultEffortOf(model, { modelDefaultEffort }),
											effortDisabled: visibilityDisabled || budgetBusy,
											onDefaultEffort: (effort) => onModelDefaultEffort(model.id, effort)
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelBudgetSummary, {
											model,
											contextWindow: ownEntry(contextWindows, model.id),
											overridden: detailBudgetCustomized,
											dirty: budgetDirty,
											onEdit: () => {
												setDetailTab("budget");
											},
											t,
											locale
										})
									]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									id: "opencode-go-model-budget-panel",
									role: "tabpanel",
									className: Models_module_css_default.modelTabPanel,
									"aria-labelledby": "opencode-go-model-budget-tab",
									hidden: detailTab !== "budget",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelBudget, {
										model,
										contextWindow: ownEntry(contextWindows, model.id),
										disabled,
										busy: budgetBusy,
										onSetContextWindow: (value) => onSetContextWindow(model.id, value),
										onDirtyChange: setBudgetDirty,
										t,
										locale
									}, model.id)
								})]
							})] })]
						})]
					}) : all.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: Section_module_css_default.hint,
						children: normalized ? t("limitsNoMatches", { query: query.trim() }) : t("limitsNoFilterMatches")
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.limitsFoot,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Models_module_css_default.limitsFootNote,
							children: t("visibilityHint")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: Models_module_css_default.limitsFootNote,
							children: t("modelsBudgetFootHint")
						})]
					})
				]
			});
		}
		// src/client/settings/Models.tsx
		function ModelSyncStatus({ models, t, locale }) {
			const status = models.status === "ready" || models.status === "failed" ? models : void 0;
			const busy = models.status === "idle" || models.status === "loading" || models.status === "ready" && models.refreshing;
			const failed = models.status === "failed" || models.status === "ready" && models.stale;
			const label = busy ? t("modelsRefreshingShort") : failed ? t("modelsSourceFailed") : status?.updatedAt === void 0 && status !== void 0 ? t("modelsSourceNeverFetched") : t("modelsSourceCurrent");
			const updated = status?.updatedAt === void 0 ? void 0 : new Date(status.updatedAt);
			const fullTime = updated ? t("modelsSourceUpdated", { time: formatDateTime(updated, locale) }) : void 0;
			const detail = `${t("modelsGoSource")}: ${label}${fullTime ? `. ${fullTime}` : ""}`;
			const sameDay = updated?.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
			const progressLabel = models.status === "ready" ? t("modelsRefreshing") : t("modelsLoading");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: Models_module_css_default.modelSync,
				role: "status",
				"aria-label": busy ? progressLabel : detail,
				"data-state": busy ? "loading" : failed ? "failed" : updated ? "ready" : "idle",
				title: detail,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: Models_module_css_default.modelSyncDot,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: label }),
					updated && !busy ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("time", {
						dateTime: updated.toISOString(),
						children: formatDateTime(updated, locale, {
							...sameDay ? {} : {
								month: "short",
								day: "numeric"
							},
							hour: "2-digit",
							minute: "2-digit",
							hour12: false
						})
					}) : null
				]
			});
		}
		function ModelsBody({ models, t }) {
			if (models.status === "failed") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: Section_module_css_default.failedNote,
				role: "alert",
				children: t("modelsFailed")
			}), models.message ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: Section_module_css_default.hint,
				children: models.message
			}) : null] });
			if (models.status !== "ready") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: Section_module_css_default.hint,
				role: "status",
				"aria-live": "polite",
				children: t("modelsLoading")
			});
			const progress = models.refreshing ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: Section_module_css_default.hint,
				role: "status",
				children: t("modelsRefreshing")
			}) : null;
			if (models.stale) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				progress,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: Section_module_css_default.failedNote,
					role: "alert",
					children: t("modelsStale")
				}),
				models.message ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: Section_module_css_default.hint,
					children: models.message
				}) : null
			] });
			const warning = models.warning;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				progress,
				warning ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: Section_module_css_default.failedNote,
					role: "alert",
					children: warning
				}) : null,
				models.count === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: Section_module_css_default.hint,
					children: t("modelsEmpty")
				}) : null
			] });
		}
		function ModelsSettings({ state, t, locale, disabled, setAutoEnableNewModels, setModelEnabled, setModelDefaultEffort, loadModels, surface = "settings", setModelContextWindow }) {
			const [query, setQuery] = (0, react.useState)("");
			const [filters, setFilters] = (0, react.useState)(emptyModelFilters);
			const [sortMode, setSortMode] = (0, react.useState)("default");
			const [batchUndo, setBatchUndo] = (0, react.useState)(null);
			const [batchMenuOpen, setBatchMenuOpen] = (0, react.useState)(false);
			const batchPopover = useDisclosurePopover(batchMenuOpen, () => {
				setBatchMenuOpen(false);
			});
			const models = state.models;
			const modelEntries = models.status === "ready" ? models.entries : void 0;
			const now = useScheduledTransitionClock((0, react.useMemo)(() => (modelEntries ?? []).map((entry) => entry.pricingMultipliers), [modelEntries]), true);
			const all = (0, react.useMemo)(() => sortModels(modelEntries ?? [], now), [modelEntries, now]);
			const { autoEnableNewModels, knownModelIds, deferredModelIds, modelVisibility } = state;
			const enabledModels = (0, react.useMemo)(() => {
				const settings = {
					autoEnableNewModels,
					knownModelIds,
					deferredModelIds,
					modelVisibility
				};
				return new Set(all.filter((model) => isModelEnabled(model, settings)));
			}, [
				all,
				autoEnableNewModels,
				knownModelIds,
				deferredModelIds,
				modelVisibility
			]);
			const customizedModelIds = (0, react.useMemo)(() => new Set(all.filter((model) => isModelCustomized(model, state.modelContextWindows, state.modelDefaultEffort)).map((model) => model.id)), [
				all,
				state.modelContextWindows,
				state.modelDefaultEffort
			]);
			const filterInput = (0, react.useMemo)(() => ({
				all,
				query,
				filters,
				now,
				enabledModels,
				customizedModelIds
			}), [
				all,
				query,
				filters,
				now,
				enabledModels,
				customizedModelIds
			]);
			const filteredEntries = (0, react.useMemo)(() => filterAndSortModels({
				...filterInput,
				sortMode
			}), [filterInput, sortMode]);
			const counts = (0, react.useMemo)(() => modelFilterCounts(filterInput), [filterInput]);
			const toggleable = (0, react.useMemo)(() => filteredEntries.filter((entry) => !entry.configurationMissing), [filteredEntries]);
			const enableTargets = (0, react.useMemo)(() => toggleable.filter((entry) => !enabledModels.has(entry)), [toggleable, enabledModels]);
			const disableTargets = (0, react.useMemo)(() => toggleable.filter((entry) => enabledModels.has(entry)), [toggleable, enabledModels]);
			const visibilityDisabled = disabled || state.pickerSaving || state.saving;
			const canEnableAll = !visibilityDisabled && enableTargets.length > 0;
			const canDisableAll = !visibilityDisabled && disableTargets.length > 0;
			const applyBatch = async (enable) => {
				const changed = (enable ? enableTargets : disableTargets).map((model) => model.id);
				setBatchMenuOpen(false);
				if (changed.length && await setModelEnabled(changed, enable)) setBatchUndo({
					keys: changed,
					restoreTo: !enable,
					action: enable ? "enable" : "disable",
					count: changed.length
				});
			};
			const viewState = {
				all,
				entries: filteredEntries,
				counts,
				now,
				query,
				filters,
				sortMode,
				batchUndo,
				setQuery,
				setFilters,
				setSortMode,
				setBatchUndo
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
				className: surface === "page" ? Models_module_css_default.cardModelsPage : Section_module_css_default.cardModels,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					id: "opencode-go-models",
					className: Section_module_css_default.cardBody + " " + Models_module_css_default.modelsBody,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.modelToolbar,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Models_module_css_default.modelToolbarTop,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Models_module_css_default.modelTitleRow,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: Models_module_css_default.modelTitle,
									children: t("modelsGoTab")
								}), models.status === "ready" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Models_module_css_default.modelCountPill,
									children: models.count
								}) : null]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Models_module_css_default.modelTools,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelSyncStatus, {
										models,
										t,
										locale
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
										variant: "outline",
										size: "sm",
										icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineRegular, { size: 14 }),
										disabled: state.models.status === "loading" || state.models.status === "ready" && state.models.refreshing,
										onClick: loadModels,
										children: t("modelsRefresh")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PreferencesControl, {
										t,
										autoEnableNewModels,
										autoEnableDisabled: Boolean(visibilityDisabled || state.saving || models.status !== "ready" || models.refreshing || models.stale),
										setAutoEnableNewModels
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										ref: batchPopover.wrapRef,
										className: Models_module_css_default.popoverWrap,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
											ref: batchPopover.triggerRef,
											type: "button",
											className: Models_module_css_default.modelBatchTrigger,
											"aria-expanded": batchMenuOpen,
											"aria-controls": "opencode-go-model-batch-menu",
											"aria-label": t("modelsBatchMenuLabel"),
											onClick: () => {
												setBatchMenuOpen((open) => !open);
											},
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("modelsBatchMenu") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronDownOutlineRegular, { className: batchMenuOpen ? Models_module_css_default.popoverChevronOpen : Models_module_css_default.popoverChevron })]
										}), batchMenuOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											id: "opencode-go-model-batch-menu",
											className: Models_module_css_default.modelPopover,
											role: "group",
											"aria-label": t("modelsBatchMenuLabel"),
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												className: Models_module_css_default.popoverItem,
												"aria-label": t("modelsEnableAll"),
												disabled: !canEnableAll,
												onClick: () => {
													applyBatch(true);
												},
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("modelsEnableAll") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: Models_module_css_default.popoverCount,
													"aria-hidden": "true",
													children: enableTargets.length
												})]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												className: Models_module_css_default.popoverItem,
												"aria-label": t("modelsDisableAll"),
												disabled: !canDisableAll,
												onClick: () => {
													applyBatch(false);
												},
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("modelsDisableAll") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: Models_module_css_default.popoverCount,
													"aria-hidden": "true",
													children: disableTargets.length
												})]
											})]
										}) : null]
									})
								]
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: Models_module_css_default.modelSubtitle,
							children: t("modelsCatalogSubtitle")
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.modelPanel,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelsBody, {
								models,
								t
							}),
							state.pickerFailed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: Section_module_css_default.failedNote,
								role: "alert",
								children: t("pickerFailed")
							}) : null,
							state.effortFailed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: Section_module_css_default.failedNote,
								role: "alert",
								children: t("modelDefaultEffortFailed")
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelEditor, {
								t,
								locale,
								disabled,
								enabledModels,
								visibilitySaving: state.pickerSaving || state.saving,
								modelDefaultEffort: state.modelDefaultEffort,
								contextWindows: state.modelContextWindows,
								budgetBusy: state.modelBudgetSaving,
								onModelDefaultEffort: setModelDefaultEffort,
								onSetContextWindow: setModelContextWindow,
								view: viewState,
								onModelEnabled: setModelEnabled
							})
						]
					})]
				})
			});
		}
		function PreferencesControl({ t, autoEnableNewModels, autoEnableDisabled, setAutoEnableNewModels }) {
			const [open, setOpen] = (0, react.useState)(false);
			const popover = useDisclosurePopover(open, () => {
				setOpen(false);
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: popover.wrapRef,
				className: Models_module_css_default.popoverWrap + " " + Models_module_css_default.preferencesWrap,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
					ref: popover.triggerRef,
					variant: "outline",
					size: "sm",
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconSlidersTwoOutlineRegular, { size: 14 }),
					"aria-label": t("modelPreferences"),
					"aria-expanded": open,
					"aria-controls": "opencode-go-model-preferences-menu",
					onClick: () => {
						setOpen((current) => !current);
					},
					children: t("modelPreferencesShort")
				}), open ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					id: "opencode-go-model-preferences-menu",
					className: Models_module_css_default.modelPopover + " " + Models_module_css_default.preferencesPopover,
					role: "group",
					"aria-label": t("modelPreferences"),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Models_module_css_default.preferencePopoverRow,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: Models_module_css_default.preferencePopoverCopy,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("autoEnableNewModels") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("autoEnableNewModelsHint") })]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
							label: t("autoEnableNewModels"),
							checked: autoEnableNewModels,
							disabled: autoEnableDisabled,
							onChange: setAutoEnableNewModels
						})]
					})
				}) : null]
			});
		}
		// src/client/settings/Section.tsx
		const SETTINGS_TABS = [
			"overview",
			"models",
			"appearance",
			"advanced"
		];
		function hasSectionProps(props) {
			return typeof props.useOpencodeGo === "function" && typeof props.t === "function" && typeof props.edit === "function" && typeof props.resetField === "function" && typeof props.save === "function" && typeof props.discard === "function" && typeof props.loadModels === "function" && typeof props.setEnabled === "function" && typeof props.setSidebarEntry === "function" && typeof props.setAutoEnableNewModels === "function" && typeof props.setModelEnabled === "function" && typeof props.setModelDefaultEffort === "function" && typeof props.setModelContextWindow === "function" && typeof props.loadAccounts === "function" && typeof props.addAccount === "function" && typeof props.renameAccount === "function" && typeof props.removeAccount === "function" && typeof props.setAccountEnabled === "function" && typeof props.replaceAccountKey === "function" && typeof props.refreshPool === "function";
		}
		function useLoadModels(state, loadModels) {
			(0, react.useEffect)(() => {
				if (state.status === "ready" && state.models.status === "idle") loadModels?.();
			}, [
				state.status,
				state.models.status,
				loadModels
			]);
		}
		function SettingsContent({ tab, state, actions, locale, surface }) {
			const { t, edit, resetField } = actions;
			const disabled = !state.writable;
			switch (tab) {
				case "accounts": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AccountsCard, {
					state: state.accounts,
					actions,
					writable: state.writable,
					t,
					locale,
					surface
				});
				case "models": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelsSettings, {
					state,
					t,
					locale,
					disabled,
					surface,
					setAutoEnableNewModels: actions.setAutoEnableNewModels,
					setModelEnabled: actions.setModelEnabled,
					loadModels: actions.loadModels,
					setModelDefaultEffort: actions.setModelDefaultEffort,
					setModelContextWindow: actions.setModelContextWindow
				});
				case "appearance": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AppearanceSettings, {
					state,
					t,
					disabled,
					saving: state.saving,
					onEdit: edit,
					resetField,
					surface,
					setSidebarEntry: surface === "settings" ? actions.setSidebarEntry : void 0
				});
				case "advanced": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AdvancedSettings, {
					state,
					t,
					locale,
					disabled,
					saving: state.saving,
					invalidLabel: t("invalidValue"),
					edit,
					resetField,
					probeConnection: actions.probeConnection,
					surface
				});
			}
		}
		function OpencodeGoSection(props) {
			if (!hasSectionProps(props)) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HostSchemeProvider, {
				source: props.hostScheme,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Loaded$1, { ...props })
			});
		}
		const noopSubscribe = () => () => {};
		function Loaded$1(props) {
			const { t, useOpencodeGo } = props;
			const state = useOpencodeGo((snapshot) => snapshot);
			const locale = props.getLocale?.();
			const tokens = useGoThemeTokens(state.appliedAppearanceTheme);
			const [tab, setTab] = (0, react.useState)("overview");
			const pageBodyRef = (0, react.useRef)(null);
			const staticOpenPage = (0, react.useCallback)(() => Boolean(props.openPage), [props.openPage]);
			const pageAvailable = (0, react.useSyncExternalStore)(props.pageOpen?.subscribe ?? noopSubscribe, props.pageOpen?.isAvailable ?? staticOpenPage, props.pageOpen?.isAvailable ?? staticOpenPage);
			const handleOpenPage = props.pageOpen ? pageAvailable ? props.pageOpen.open : void 0 : props.openPage;
			(0, react.useEffect)(() => {
				if (pageBodyRef.current && pageBodyRef.current.scrollTop > 0) pageBodyRef.current.scrollTop = 0;
			}, [tab]);
			useLoadModels(state, props.loadModels);
			if (state.status === "loading") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: Section_module_css_default.page,
				style: themeStyle(tokens),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: Section_module_css_default.intro,
					role: "status",
					children: t("settingsLoading")
				})
			});
			if (state.status === "unavailable") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: Section_module_css_default.page,
				style: themeStyle(tokens),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: Section_module_css_default.intro,
					children: t("unavailable")
				})
			});
			const disabled = !state.writable;
			const enabledSummary = state.enabled ? t("enabledHint") : t("enabledOff");
			const advancedOverridden = STAGED_TEXT_FIELDS.some((field) => state[field].overridden);
			const advancedMarked = state.dirty || advancedOverridden;
			const modelsIssue = state.pickerFailed || state.effortFailed || state.models.status === "failed" || state.models.status === "ready" && state.models.stale;
			const tabs = [
				{
					id: "overview",
					label: t("settingsTabOverview")
				},
				{
					id: "models",
					label: t("settingsTabModels"),
					mark: modelsIssue ? "issue" : void 0
				},
				{
					id: "appearance",
					label: t("settingsTabAppearance")
				},
				{
					id: "advanced",
					label: t("settingsTabAdvanced"),
					mark: advancedMarked ? "override" : void 0
				}
			];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Section_module_css_default.page,
				style: themeStyle(tokens),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					ref: pageBodyRef,
					className: Section_module_css_default.pageBody,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Section_module_css_default.pageTop,
							children: handleOpenPage ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Section_module_css_default.head,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
									className: Section_module_css_default.title,
									children: t("titleLabel")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "outline",
									size: "sm",
									onClick: () => {
										handleOpenPage();
									},
									children: t("openFullPage")
								})]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
								className: Section_module_css_default.title,
								children: t("titleLabel")
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Section_module_css_default.pageTabs,
							role: "tablist",
							"aria-label": t("settingsTabsLabel"),
							children: tabs.map((item, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								id: `opencode-go-tab-${item.id}`,
								"aria-selected": tab === item.id,
								"aria-controls": `opencode-go-panel-${item.id}`,
								"data-marked": item.mark ? "" : void 0,
								"data-mark-tone": item.mark,
								tabIndex: tab === item.id ? 0 : -1,
								className: Section_module_css_default.pageTab,
								onClick: () => {
									setTab(item.id);
								},
								onKeyDown: (event) => {
									if (![
										"ArrowLeft",
										"ArrowRight",
										"Home",
										"End"
									].includes(event.key)) return;
									event.preventDefault();
									const next = event.key === "Home" ? SETTINGS_TABS[0] : event.key === "End" ? SETTINGS_TABS[SETTINGS_TABS.length - 1] : SETTINGS_TABS[(index + (event.key === "ArrowRight" ? 1 : SETTINGS_TABS.length - 1)) % SETTINGS_TABS.length];
									setTab(next);
									document.getElementById(`opencode-go-tab-${next}`)?.focus();
								},
								children: [item.label, item.mark ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: Section_module_css_default.tabMark,
									"data-tone": item.mark,
									title: t(item.mark === "issue" ? "tabIssue" : state.dirty ? "tabUnsaved" : "overridden"),
									"aria-hidden": "true"
								}) : null]
							}, item.id))
						}),
						tab === "overview" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Section_module_css_default.tabPanel,
							role: "tabpanel",
							id: "opencode-go-panel-overview",
							"aria-labelledby": "opencode-go-tab-overview",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Section_module_css_default.overviewRows,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
									className: Section_module_css_default.card,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: Section_module_css_default.overviewToggle,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: Section_module_css_default.settingCopy,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
												className: Section_module_css_default.cardTitle,
												children: t("enabledLabel")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
												className: Section_module_css_default.settingDesc,
												children: enabledSummary
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
											checked: state.enabled,
											label: t("enabledLabel"),
											disabled: disabled || state.saving || state.pickerSaving,
											onChange: props.setEnabled
										})]
									}), state.enabledFailed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: Section_module_css_default.failedNote,
										role: "alert",
										children: t("enabledFailed")
									}) : null]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsContent, {
									tab: "accounts",
									state,
									actions: props,
									locale,
									surface: "settings"
								})]
							})
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: Section_module_css_default.tabPanel,
							role: "tabpanel",
							id: `opencode-go-panel-${tab}`,
							"aria-labelledby": `opencode-go-tab-${tab}`,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsContent, {
								tab,
								state,
								actions: props,
								locale,
								surface: "settings"
							})
						}),
						disabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: Section_module_css_default.hint,
							children: t("readOnly")
						}) : null
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: Section_module_css_default.actions,
					children: [
						tab === "advanced" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							variant: "primary",
							size: "md",
							disabled: disabled || !state.dirty || state.invalid || state.saving || state.pickerSaving,
							onClick: props.save,
							children: state.saving ? t("saving") : t("save")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							variant: "outline",
							size: "md",
							disabled: disabled || !state.dirty || state.saving,
							onClick: props.discard,
							children: t("discard")
						})] }) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("a", {
							className: Section_module_css_default.starLink,
							href: "https://github.com/iBobby-DSH-Plugins/dsh-opencode-go",
							target: "_blank",
							rel: "noopener noreferrer",
							title: t("starProjectTitle"),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
								viewBox: "0 0 24 24",
								width: "18",
								height: "18",
								fill: "currentColor",
								"aria-hidden": "true",
								focusable: "false",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" })
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("starProject") })]
						}),
						tab === "advanced" && state.failed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: Section_module_css_default.failedNote,
							children: t("savedFailed")
						}) : null
					]
				})]
			});
		}
		// src/client/pages/Page.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/pages/Page.module.css", "._9a02ma_root{background:var(--go-bg);min-width:0;height:100%;min-height:0;color:var(--go-text);font-family:var(--go-font);font-size:var(--go-fs-sm);-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto;flex-direction:column;line-height:1.55;display:flex;overflow:hidden}._9a02ma_scroller{overscroll-behavior:contain;min-height:0;padding:calc(26px + var(--dsh-frame-top-clearance,0px)) 0 56px;--scrollbar-thumb:var(--go-border-strong);--scrollbar-track:transparent;scrollbar-gutter:stable;scrollbar-width:auto;scrollbar-color:var(--scrollbar-thumb) var(--scrollbar-track);flex:1;scroll-padding-block:6px;overflow:hidden auto}._9a02ma_scroller:hover{--scrollbar-thumb:var(--go-muted)}@supports not (scrollbar-color:auto){._9a02ma_scroller::-webkit-scrollbar{width:12px;height:12px}._9a02ma_scroller::-webkit-scrollbar-track{background:var(--scrollbar-track)}._9a02ma_scroller::-webkit-scrollbar-thumb{background:var(--scrollbar-thumb);background-clip:content-box;border:3px solid #0000;border-radius:999px}}._9a02ma_page{box-sizing:border-box;width:100%;max-width:1028px;margin:0 auto;padding:0 24px;container-type:inline-size}._9a02ma_settingsPage,._9a02ma_usagePage{flex-direction:column;min-width:0;display:flex;container-type:inline-size}._9a02ma_settingsPage{gap:12px}._9a02ma_usagePage{width:100%}._9a02ma_root[data-page-tab=models] ._9a02ma_scroller{flex-direction:column;display:flex}._9a02ma_root[data-page-tab=models] ._9a02ma_page,._9a02ma_root[data-page-tab=models] ._9a02ma_body{flex-direction:column;flex:1 0 auto;display:flex}._9a02ma_root[data-page-tab=models] ._9a02ma_settingsPage{flex:1 0 auto}._9a02ma_footnote{font-size:var(--go-fs-xs);color:var(--go-muted);margin:0;line-height:1.6}._9a02ma_usageUnavailable{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);color:var(--go-muted);font-family:var(--go-font);font-size:var(--go-fs-sm);margin:0;padding:18px 20px;line-height:1.6}._9a02ma_usageUnavailable p{margin:0}._9a02ma_head{flex:none;justify-content:space-between;align-items:flex-start;gap:18px;display:flex}._9a02ma_page button,._9a02ma_page input,._9a02ma_page select,._9a02ma_page textarea{font-family:var(--go-font)}._9a02ma_headLead{align-items:center;gap:12px;min-width:0;display:flex}._9a02ma_brandBadge{border:1px solid color-mix(in srgb, var(--go-accent) 28%, var(--go-border));border-radius:var(--go-radius-card);background:color-mix(in srgb, var(--go-accent) 12%, var(--go-surface));width:40px;height:40px;color:var(--go-accent);box-shadow:var(--go-tile-shadow);flex:none;justify-content:center;align-items:center;display:inline-flex}._9a02ma_headMain{flex-direction:column;min-width:0;display:flex}._9a02ma_title{font-family:var(--go-display-font);font-size:var(--go-fs-2xl);line-height:1.25;font-weight:var(--go-display-weight);letter-spacing:var(--go-display-tracking);color:var(--go-text);margin:0}._9a02ma_sub{color:var(--go-muted-soft);font-size:var(--go-fs-xs);margin:4px 0 0;line-height:1.5}._9a02ma_headActions{flex:none;align-items:center;gap:8px;padding-top:4px;display:flex}._9a02ma_statusChip{max-width:min(46ch,42vw);color:var(--go-muted);font-size:var(--go-fs-xs);align-items:center;gap:6px;padding:0 2px;line-height:1.4;display:inline-flex;overflow:hidden}._9a02ma_statusChip[data-on=true]{color:var(--go-success)}._9a02ma_statusDot{width:6px;height:6px;box-shadow:0 0 0 3px color-mix(in srgb, currentColor 18%, transparent);background:currentColor;border-radius:50%;flex:none}._9a02ma_statusText{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}._9a02ma_tabs{border-bottom:1px solid var(--go-border-subtle);overscroll-behavior-x:contain;scrollbar-width:none;flex:none;align-items:center;gap:2px;margin:18px 0 20px;padding:0 2px;display:flex;overflow-x:auto}._9a02ma_tabs::-webkit-scrollbar{display:none}._9a02ma_tab{border-radius:var(--go-radius-small) var(--go-radius-small) 0 0;height:38px;color:var(--go-muted);font:inherit;font-size:var(--go-fs-sm);white-space:nowrap;cursor:pointer;background:0 0;border:0;align-items:center;gap:6px;padding:0 11px;line-height:1.4;display:inline-flex;position:relative}._9a02ma_tabDot{background:var(--go-accent);border-radius:50%;flex:none;width:6px;height:6px}._9a02ma_tab:hover{color:var(--go-text);background:var(--go-surface-panel)}._9a02ma_tab[aria-selected=true]{color:var(--go-text);font-weight:600}._9a02ma_tab[aria-selected=true]:after{content:\"\";background:var(--go-text);border-radius:2px;height:2px;position:absolute;bottom:-1px;left:9px;right:9px}._9a02ma_tab:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}._9a02ma_statusNote{color:var(--go-muted);font-size:var(--go-fs-xs);margin:24px 0 0;line-height:1.6}._9a02ma_body{min-height:260px;animation:.16s _9a02ma_pageIn}@keyframes _9a02ma_pageIn{0%{opacity:0;transform:translateY(2px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){._9a02ma_body{animation:none}}@media (height<=480px){._9a02ma_root[data-page-tab=models] ._9a02ma_scroller,._9a02ma_root[data-page-tab=models] ._9a02ma_page{display:block}._9a02ma_root[data-page-tab=models] ._9a02ma_body{flex:none;display:block}._9a02ma_root[data-page-tab=models] ._9a02ma_settingsPage{flex:none}}@container (width<=440px){._9a02ma_root[data-page-tab=models] ._9a02ma_body{flex:none;display:block}._9a02ma_root[data-page-tab=models] ._9a02ma_settingsPage{flex:none}}._9a02ma_crash{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);flex-direction:column;align-items:flex-start;gap:8px;padding:20px;display:flex}._9a02ma_crashTitle{font-size:var(--go-fs-md);color:var(--go-text);margin:0;font-weight:600;line-height:1.5}._9a02ma_crashHint{color:var(--go-muted);font-size:var(--go-fs-xs);margin:0 0 4px;line-height:1.6}._9a02ma_saveBar{z-index:2;border:1px solid var(--go-border-elevated);border-radius:var(--go-radius-control);background:var(--go-surface-elevated);box-shadow:var(--go-shadow);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:18px;padding:11px 14px;display:flex;position:sticky;bottom:0}._9a02ma_saveNote{flex-direction:column;gap:2px;min-width:0;display:flex}._9a02ma_saveFailed{color:var(--go-danger);font-size:var(--go-fs-xs);margin:0;line-height:1.5}._9a02ma_saveReadOnly{color:var(--go-muted);font-size:var(--go-fs-xs);margin:0;line-height:1.5}._9a02ma_saveActions{align-items:center;gap:8px;margin-left:auto;display:flex}@container (width<=720px){._9a02ma_head{flex-wrap:wrap;gap:10px}._9a02ma_title{font-size:var(--go-fs-xl)}._9a02ma_headActions{padding-top:0}._9a02ma_statusChip{max-width:100%}}");
		var Page_module_css_default = {
			"body": "_9a02ma_body",
			"brandBadge": "_9a02ma_brandBadge",
			"crash": "_9a02ma_crash",
			"crashHint": "_9a02ma_crashHint",
			"crashTitle": "_9a02ma_crashTitle",
			"footnote": "_9a02ma_footnote",
			"head": "_9a02ma_head",
			"headActions": "_9a02ma_headActions",
			"headLead": "_9a02ma_headLead",
			"headMain": "_9a02ma_headMain",
			"page": "_9a02ma_page",
			"pageIn": "_9a02ma_pageIn",
			"root": "_9a02ma_root",
			"saveActions": "_9a02ma_saveActions",
			"saveBar": "_9a02ma_saveBar",
			"saveFailed": "_9a02ma_saveFailed",
			"saveNote": "_9a02ma_saveNote",
			"saveReadOnly": "_9a02ma_saveReadOnly",
			"scroller": "_9a02ma_scroller",
			"settingsPage": "_9a02ma_settingsPage",
			"statusChip": "_9a02ma_statusChip",
			"statusDot": "_9a02ma_statusDot",
			"statusNote": "_9a02ma_statusNote",
			"statusText": "_9a02ma_statusText",
			"sub": "_9a02ma_sub",
			"tab": "_9a02ma_tab",
			"tabDot": "_9a02ma_tabDot",
			"tabs": "_9a02ma_tabs",
			"title": "_9a02ma_title",
			"usagePage": "_9a02ma_usagePage",
			"usageUnavailable": "_9a02ma_usageUnavailable"
		};
		// src/client/pages/types.ts
		const PAGE_TABS = [
			"overview",
			"usage",
			"accounts",
			"models",
			"appearance",
			"advanced",
			"about"
		];
		const TAB_COPY = {
			overview: "tabOverview",
			usage: "tabUsage",
			accounts: "tabAccounts",
			models: "tabModels",
			appearance: "tabAppearance",
			advanced: "tabAdvanced",
			about: "tabAbout"
		};
		// src/client/pages/nav.ts
		const pageTabStore = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)("overview");
		const usageNavigation = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)({ revision: 0 });
		function setPageTab(tab, accountRef) {
			if (!PAGE_TABS.includes(tab)) return;
			const current = usageNavigation.getSnapshot();
			if (tab === "usage" && accountRef) usageNavigation.set({
				revision: current.revision + 1,
				accountRef
			});
			else if (tab !== "usage") consumeUsageAccount(current);
			pageTabStore.set(tab);
		}
		function useUsageNavigation() {
			return (0, react.useSyncExternalStore)(usageNavigation.subscribe, usageNavigation.getSnapshot, usageNavigation.getSnapshot);
		}
		function consumeUsageAccount(request) {
			if (request.accountRef && usageNavigation.getSnapshot() === request) usageNavigation.set({ revision: request.revision });
		}
		function usePageTab() {
			return (0, react.useSyncExternalStore)(pageTabStore.subscribe, pageTabStore.getSnapshot, pageTabStore.getSnapshot);
		}
		// src/client/pages/AboutPage.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/pages/AboutPage.module.css", ".pbfBmq_grid{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:12px;display:grid}.pbfBmq_card{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);min-width:0;box-shadow:var(--go-card-shadow);padding:16px 17px}.pbfBmq_cardHead{justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;display:flex}.pbfBmq_titleLead{align-items:center;gap:8px;min-width:0;display:inline-flex}.pbfBmq_aboutMark{border:1px solid color-mix(in srgb, var(--go-accent) 26%, var(--go-border));border-radius:var(--go-radius-small);background:color-mix(in srgb, var(--go-accent) 10%, var(--go-surface-2));width:26px;height:26px;color:var(--go-accent);flex:none;justify-content:center;align-items:center;display:inline-flex}.pbfBmq_cardTitle{font-size:var(--go-fs-sm);color:var(--go-text);margin:0;font-weight:600;line-height:20px}.pbfBmq_rows{flex-direction:column;margin:0;display:flex}.pbfBmq_row{justify-content:space-between;align-items:baseline;gap:14px;padding:5px 0;display:flex}.pbfBmq_rowLabel{color:var(--go-muted);font-size:var(--go-fs-xs);flex:none;line-height:1.5}.pbfBmq_rowValue{text-overflow:ellipsis;white-space:nowrap;text-align:right;min-width:0;color:var(--go-text);font-size:var(--go-fs-xs);margin:0;line-height:1.5;overflow:hidden}.pbfBmq_rowValueMono{font-family:var(--go-number-font);font-size:var(--go-fs-xs)}.pbfBmq_divider{background:var(--go-border-subtle);height:1px;margin:12px 0}.pbfBmq_links{flex-wrap:wrap;align-items:center;gap:14px;display:flex}.pbfBmq_link{border-radius:var(--go-radius-small);color:var(--go-accent);font-size:var(--go-fs-xs);align-items:center;gap:4px;line-height:1.5;text-decoration:none;display:inline-flex}.pbfBmq_link:hover{text-underline-offset:3px;text-decoration:underline}.pbfBmq_link:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.pbfBmq_diagFoot{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;display:flex}.pbfBmq_diagHint{min-width:0;color:var(--go-muted-soft);font-size:var(--go-fs-xs);flex:180px;margin:0;line-height:1.5}@container (width<=720px){.pbfBmq_grid{grid-template-columns:1fr}}");
		var AboutPage_module_css_default = {
			"aboutMark": "pbfBmq_aboutMark",
			"card": "pbfBmq_card",
			"cardHead": "pbfBmq_cardHead",
			"cardTitle": "pbfBmq_cardTitle",
			"diagFoot": "pbfBmq_diagFoot",
			"diagHint": "pbfBmq_diagHint",
			"divider": "pbfBmq_divider",
			"grid": "pbfBmq_grid",
			"link": "pbfBmq_link",
			"links": "pbfBmq_links",
			"row": "pbfBmq_row",
			"rowLabel": "pbfBmq_rowLabel",
			"rowValue": "pbfBmq_rowValue",
			"rowValueMono": "pbfBmq_rowValueMono",
			"rows": "pbfBmq_rows",
			"titleLead": "pbfBmq_titleLead"
		};
		// src/client/build-info.ts
		const CLIENT_BUILD_INFO = {
			packageName: "dsh-opencode-go",
			version: "0.7.13",
			supportedHosts: {
				"node": "^24.22.3 || >=26.13.1",
				"dsh": ">=0.3.0-rc.1 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0"
			}.dsh.replaceAll(" || ", " / "),
			build: "tsdown + lightningcss"
		};
		// src/client/pages/AboutPage.tsx
		const REPO_URL = "https://github.com/iBobby-DSH-Plugins/dsh-opencode-go";
		const RELEASES_URL = `${REPO_URL}/releases`;
		function redactEndpoint(raw) {
			const trimmed = raw.trim();
			if (!trimmed) return "default";
			try {
				const parsed = new URL(trimmed);
				return `${parsed.protocol}//${parsed.host}`;
			} catch {
				return "invalid";
			}
		}
		function redactProxy(raw) {
			const trimmed = raw.trim();
			if (!trimmed) return "none";
			try {
				return `${new URL(trimmed).protocol}//<redacted>`;
			} catch {
				return "configured";
			}
		}
		function buildDiagnosticsMarkdown(state, historyAvailable) {
			const entries = state.accounts.entries;
			const configured = entries.filter((entry) => entry.configured === true).length;
			const unreadable = entries.filter((entry) => entry.failed === true).length;
			const modelStatus = state.models.status === "ready" ? `ready (${state.models.count}${state.models.stale ? ", stale" : ""})` : state.models.status;
			const lines = [
				"### dsh-opencode-go diagnostics",
				`- Version: v${CLIENT_BUILD_INFO.version} (${CLIENT_BUILD_INFO.packageName})`,
				`- Supported DSH versions: ${CLIENT_BUILD_INFO.supportedHosts}`,
				`- Service enabled: ${state.enabled ? "yes" : "no"}`,
				`- Transport: ${state.transport.text}`,
				`- Sidebar entry: ${state.sidebarEntry ? "enabled" : "disabled"}`,
				`- Console history: ${historyAvailable ? "available" : "unavailable"}`,
				`- Theme / Pill: ${state.appliedAppearanceTheme} / ${state.usagePillStyle.text} (border=${state.usagePillBorder.text}, display=${state.usageDisplay.text})`,
				`- Accounts: ${configured}/${entries.length} configured${unreadable > 0 ? `, ${unreadable} unreadable` : ""}, pool enabled=${entries.filter((row) => row.enabled !== false).length}`,
				`- Models catalog: ${modelStatus}`,
				`- Endpoints: go=${redactEndpoint(state.baseURL.text)}, proxy=${redactProxy(state.proxyURL.text)}`
			];
			if (state.models.status === "failed" && state.models.message) lines.push(`- Catalog error: ${state.models.message}`);
			else if (state.models.status === "ready" && state.models.message) lines.push(`- Catalog notice: ${state.models.message}`);
			return lines.join("\n");
		}
		function InfoRow({ label, value, mono = false }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: AboutPage_module_css_default.row,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", {
					className: AboutPage_module_css_default.rowLabel,
					children: label
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {
					className: mono ? `${AboutPage_module_css_default.rowValue} ${AboutPage_module_css_default.rowValueMono}` : AboutPage_module_css_default.rowValue,
					children: value
				})]
			});
		}
		function StateTag({ available, t, on = "aboutOk", off = "aboutOff" }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
				tone: available ? "success" : "quiet",
				children: t(available ? on : off)
			});
		}
		function AboutPage({ state, actions, locale }) {
			const t = actions.t;
			const readme = locale?.startsWith("zh") ? "README.md" : "README.en.md";
			const [copyState, setCopyState] = (0, react.useState)("idle");
			const copyTimer = (0, react.useRef)(void 0);
			(0, react.useEffect)(() => () => {
				if (copyTimer.current !== void 0) clearTimeout(copyTimer.current);
			}, []);
			const total = state.accounts.entries.length;
			const analyticsReady = useAnalyticsReady(actions.readers?.analyticsReady);
			const history = actions.readers?.readAnalytics !== void 0 && analyticsReady;
			const refreshedAt = state.accounts.entries.reduce((latest, entry) => Math.max(latest, entry.updatedAt ?? 0), 0);
			const refreshed = refreshedAt > 0 ? formatDateTime(refreshedAt, locale, {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit"
			}) : t("aboutNa");
			const onCopyDiagnostics = async () => {
				const ok = await (0, _deepseek_ai_dsh_client_ui_primitives_client.writeClipboard)(buildDiagnosticsMarkdown(state, history));
				setCopyState(ok ? "copied" : "failed");
				if (copyTimer.current !== void 0) clearTimeout(copyTimer.current);
				copyTimer.current = setTimeout(() => {
					setCopyState("idle");
				}, 2500);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: AboutPage_module_css_default.grid,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: AboutPage_module_css_default.card,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AboutPage_module_css_default.cardHead,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: AboutPage_module_css_default.titleLead,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: AboutPage_module_css_default.aboutMark,
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GoRowIcon, { size: 16 })
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
									className: AboutPage_module_css_default.cardTitle,
									children: t("aboutTitle")
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives_client.Tag, {
								tone: "neutral",
								children: ["v", CLIENT_BUILD_INFO.version]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
							className: AboutPage_module_css_default.rows,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoRow, {
									label: t("aboutPackage"),
									value: CLIENT_BUILD_INFO.packageName,
									mono: true
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoRow, {
									label: t("aboutHost"),
									value: CLIENT_BUILD_INFO.supportedHosts,
									mono: true
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoRow, {
									label: t("aboutEntry"),
									value: state.sidebarEntry ? t("aboutEntryValue") : t("aboutEntryHidden"),
									mono: true
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoRow, {
									label: t("aboutBuild"),
									value: CLIENT_BUILD_INFO.build
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: AboutPage_module_css_default.divider }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AboutPage_module_css_default.links,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("a", {
									className: AboutPage_module_css_default.link,
									href: REPO_URL,
									target: "_blank",
									rel: "noopener noreferrer",
									children: [t("aboutRepo"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "↗"
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("a", {
									className: AboutPage_module_css_default.link,
									href: `${REPO_URL}/blob/main/${readme}`,
									target: "_blank",
									rel: "noopener noreferrer",
									children: [t("aboutDocs"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "↗"
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("a", {
									className: AboutPage_module_css_default.link,
									href: RELEASES_URL,
									target: "_blank",
									rel: "noopener noreferrer",
									children: [t("aboutReleases"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "↗"
									})]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: AboutPage_module_css_default.card,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: AboutPage_module_css_default.cardHead,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
								className: AboutPage_module_css_default.cardTitle,
								children: t("aboutDiagnostics")
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
							className: AboutPage_module_css_default.rows,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoRow, {
									label: t("nav"),
									value: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateTag, {
										available: state.enabled,
										t,
										on: "pageStatusOn",
										off: "pageStatusOff"
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoRow, {
									label: t("aboutHistory"),
									value: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateTag, {
										available: history,
										t
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoRow, {
									label: t("accountsTitle"),
									value: String(total),
									mono: true
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoRow, {
									label: t("aboutLastRefresh"),
									value: refreshed,
									mono: true
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: AboutPage_module_css_default.divider }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: AboutPage_module_css_default.diagFoot,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: AboutPage_module_css_default.diagHint,
								children: t("aboutExportHint")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
								variant: "outline",
								size: "sm",
								onClick: () => {
									onCopyDiagnostics();
								},
								children: t(copyState === "copied" ? "aboutCopiedDiagnostics" : copyState === "failed" ? "aboutCopyFailed" : "aboutCopyDiagnostics")
							})]
						})
					]
				})]
			});
		}
		// src/client/pages/OverviewPage.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/pages/OverviewPage.module.css", ".t_S6ba_kpis{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;display:grid}.t_S6ba_kpi{border:1px solid var(--go-border-elevated);border-radius:var(--go-radius-card);background:var(--go-surface-elevated);min-width:0;box-shadow:var(--go-tile-shadow);flex-direction:column;padding:14px 15px;display:flex}.t_S6ba_kpiLabel{color:var(--go-muted);font-size:var(--go-fs-xs);line-height:1.5}.t_S6ba_kpiValue{font-family:var(--go-number-font);font-size:var(--go-fs-xl);letter-spacing:-.4px;font-variant-numeric:tabular-nums;white-space:nowrap;text-overflow:ellipsis;margin-top:6px;font-weight:600;line-height:30px;overflow:hidden}.t_S6ba_kpiUnit{font-style:normal;font-size:var(--go-fs-sm);color:var(--go-muted);margin-left:2px;font-weight:500}.t_S6ba_kpiFoot{color:var(--go-muted-soft);font-size:var(--go-fs-2xs);white-space:nowrap;text-overflow:ellipsis;margin-top:5px;line-height:1.5;overflow:hidden}.t_S6ba_note{color:var(--go-muted);font-size:var(--go-fs-xs);margin:12px 0 0;line-height:1.6}.t_S6ba_mainGrid{grid-template-columns:1.45fr 1fr;align-items:stretch;gap:12px;margin-top:12px;display:grid}.t_S6ba_stack{flex-direction:column;gap:12px;min-width:0;height:100%;display:flex}.t_S6ba_stack>.t_S6ba_card:last-child{flex:1}.t_S6ba_card{border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);min-width:0;box-shadow:var(--go-card-shadow);flex-direction:column;padding:16px 17px;display:flex}.t_S6ba_cardHead{justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;display:flex}.t_S6ba_cardHeadActions{flex-wrap:wrap;align-items:center;gap:6px;display:inline-flex}.t_S6ba_cardTitle{font-size:var(--go-fs-sm);color:var(--go-text);margin:0;font-weight:600;line-height:20px}.t_S6ba_accountHead{align-items:center;gap:10px;display:flex}.t_S6ba_avatar{border:1px solid color-mix(in srgb, var(--go-accent) 28%, var(--go-border));border-radius:var(--go-radius-control);background:color-mix(in srgb, var(--go-accent) 14%, var(--go-surface-2));width:34px;height:34px;color:var(--go-accent);font-size:var(--go-fs-sm);flex:none;justify-content:center;align-items:center;font-weight:700;display:inline-flex}.t_S6ba_accountIdentity{flex-direction:column;gap:2px;min-width:0;display:flex}.t_S6ba_accountNameRow{align-items:center;gap:8px;min-width:0;display:flex}.t_S6ba_accountName{text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:var(--go-fs-md);color:var(--go-text);font-weight:600;line-height:20px;overflow:hidden}.t_S6ba_accountMeta{color:var(--go-muted);font-size:var(--go-fs-xs);overflow-wrap:anywhere;line-height:1.5}.t_S6ba_onboard{border:1px solid var(--go-border-subtle);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);flex-direction:column;gap:8px;padding:12px 14px;display:flex}.t_S6ba_onboardTitle{font-size:var(--go-fs-sm);color:var(--go-text);margin:0;font-weight:600}.t_S6ba_onboardSub{font-size:var(--go-fs-xs);color:var(--go-muted);margin:0;line-height:1.5}.t_S6ba_onboardSteps{font-size:var(--go-fs-xs);color:var(--go-text);flex-direction:column;gap:6px;margin:2px 0 0;padding:0;line-height:1.45;list-style:none;display:flex}.t_S6ba_onboardSteps li{align-items:baseline;gap:8px;display:flex}.t_S6ba_stepNum{background:var(--go-accent-soft);width:18px;height:18px;color:var(--go-accent);font-family:var(--go-number-font);font-size:var(--go-fs-2xs);border-radius:999px;flex:none;justify-content:center;align-items:center;font-weight:600;display:inline-flex}.t_S6ba_onboardActions{margin-top:4px}.t_S6ba_quotas{flex-direction:column;gap:13px;margin-top:14px;display:flex}.t_S6ba_quotaMeta{font-size:var(--go-fs-xs);align-items:baseline;gap:10px;margin-bottom:6px;display:flex}.t_S6ba_quotaName{color:var(--go-text);font-weight:550}.t_S6ba_quotaReset{min-width:0;color:var(--go-muted-soft);font-size:var(--go-fs-2xs);text-overflow:ellipsis;white-space:nowrap;flex:1;line-height:1.5;overflow:hidden}.t_S6ba_quotaPct{font-family:var(--go-number-font);font-variant-numeric:tabular-nums;color:var(--go-text);font-weight:600}.t_S6ba_bar{border-radius:var(--go-radius-pill);background:var(--go-track);height:7px;overflow:hidden}.t_S6ba_barFill{border-radius:inherit;background:var(--go-accent);height:100%;display:block}.t_S6ba_bar[data-level=high] .t_S6ba_barFill{background:var(--go-warning)}.t_S6ba_bar[data-level=limited] .t_S6ba_barFill{background:var(--go-danger)}.t_S6ba_divider{background:var(--go-border-subtle);height:1px;margin:14px 0}.t_S6ba_switchRow{align-items:flex-start;gap:12px;display:flex}.t_S6ba_switchText{flex-direction:column;flex:1;gap:2px;min-width:0;display:flex}.t_S6ba_switchTitle{font-size:var(--go-fs-xs);color:var(--go-text);font-weight:550;line-height:1.5}.t_S6ba_switchHint{color:var(--go-muted-soft);font-size:var(--go-fs-xs);line-height:1.5}.t_S6ba_failed{color:var(--go-danger);font-size:var(--go-fs-xs);margin:8px 0 0;line-height:1.5}.t_S6ba_cardActions{flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin-top:12px;display:flex}.t_S6ba_mainGrid>.t_S6ba_card .t_S6ba_cardActions,.t_S6ba_stack>.t_S6ba_card:last-child .t_S6ba_cardActions{margin-top:auto;padding-top:12px}.t_S6ba_stamp{min-width:0;color:var(--go-muted-soft);font-size:var(--go-fs-2xs);flex:auto;line-height:1.5}.t_S6ba_statRow{font-size:var(--go-fs-xs);justify-content:space-between;align-items:baseline;gap:12px;padding:5px 0;display:flex}.t_S6ba_statLabel{color:var(--go-muted);flex:none}.t_S6ba_statValue{text-overflow:ellipsis;white-space:nowrap;text-align:right;min-width:0;color:var(--go-text);overflow:hidden}.t_S6ba_footnote{color:var(--go-muted-soft);font-size:var(--go-fs-2xs);margin:16px 0 0;line-height:1.6}@container (width<=860px){.t_S6ba_kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.t_S6ba_mainGrid{grid-template-columns:1fr}}@container (width<=560px){.t_S6ba_kpis{grid-template-columns:1fr}}");
		var OverviewPage_module_css_default = {
			"accountHead": "t_S6ba_accountHead",
			"accountIdentity": "t_S6ba_accountIdentity",
			"accountMeta": "t_S6ba_accountMeta",
			"accountName": "t_S6ba_accountName",
			"accountNameRow": "t_S6ba_accountNameRow",
			"avatar": "t_S6ba_avatar",
			"bar": "t_S6ba_bar",
			"barFill": "t_S6ba_barFill",
			"card": "t_S6ba_card",
			"cardActions": "t_S6ba_cardActions",
			"cardHead": "t_S6ba_cardHead",
			"cardHeadActions": "t_S6ba_cardHeadActions",
			"cardTitle": "t_S6ba_cardTitle",
			"divider": "t_S6ba_divider",
			"failed": "t_S6ba_failed",
			"footnote": "t_S6ba_footnote",
			"kpi": "t_S6ba_kpi",
			"kpiFoot": "t_S6ba_kpiFoot",
			"kpiLabel": "t_S6ba_kpiLabel",
			"kpiUnit": "t_S6ba_kpiUnit",
			"kpiValue": "t_S6ba_kpiValue",
			"kpis": "t_S6ba_kpis",
			"mainGrid": "t_S6ba_mainGrid",
			"note": "t_S6ba_note",
			"onboard": "t_S6ba_onboard",
			"onboardActions": "t_S6ba_onboardActions",
			"onboardSteps": "t_S6ba_onboardSteps",
			"onboardSub": "t_S6ba_onboardSub",
			"onboardTitle": "t_S6ba_onboardTitle",
			"quotaMeta": "t_S6ba_quotaMeta",
			"quotaName": "t_S6ba_quotaName",
			"quotaPct": "t_S6ba_quotaPct",
			"quotaReset": "t_S6ba_quotaReset",
			"quotas": "t_S6ba_quotas",
			"stack": "t_S6ba_stack",
			"stamp": "t_S6ba_stamp",
			"statLabel": "t_S6ba_statLabel",
			"statRow": "t_S6ba_statRow",
			"statValue": "t_S6ba_statValue",
			"stepNum": "t_S6ba_stepNum",
			"switchHint": "t_S6ba_switchHint",
			"switchRow": "t_S6ba_switchRow",
			"switchText": "t_S6ba_switchText",
			"switchTitle": "t_S6ba_switchTitle"
		};
		// src/client/pages/OverviewPage.tsx
		function Kpi({ label, value, foot, title }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: OverviewPage_module_css_default.kpi,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: OverviewPage_module_css_default.kpiLabel,
						children: label
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
						className: OverviewPage_module_css_default.kpiValue,
						title,
						children: value
					}),
					foot === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: OverviewPage_module_css_default.kpiFoot,
						children: foot
					})
				]
			});
		}
		function OverviewPage({ state, actions, locale, go }) {
			const t = actions.t;
			const readAnalytics = actions.readers?.readAnalytics;
			const usageStore = actions.readers?.usageStore;
			const { entries: accounts } = state.accounts;
			const [preview, setPreview] = (0, react.useState)();
			const accountRef = preview && accounts.some((row) => row.apiKeyEnv === preview) ? preview : state.accounts.activeRef;
			const canRead = accounts.some((entry) => entry.apiKeyEnv === accountRef && entry.enabled !== false);
			const pool = poolSummary(state.accounts, t);
			const analyticsReady = useAnalyticsReady(actions.readers?.analyticsReady) && readAnalytics !== void 0;
			const revision = useUsageRevision(usageStore);
			const quota = useUsageSnapshot(usageStore, accountRef);
			const reportKey = JSON.stringify([accountRef, revision]);
			const [history, setHistory] = (0, react.useState)(null);
			const report = analyticsReady && history?.key === reportKey ? history.report : null;
			const [reportFailed, setReportFailed] = (0, react.useState)(false);
			const [reportLoading, setReportLoading] = (0, react.useState)(false);
			const readers = (0, react.useRef)(readAnalytics);
			readers.current = readAnalytics;
			(0, react.useEffect)(() => {
				const read = readers.current;
				if (!analyticsReady || read === void 0 || !accountRef || !canRead) {
					setHistory(null);
					setReportFailed(false);
					setReportLoading(false);
					return;
				}
				const controller = new AbortController();
				let stopped = false;
				setHistory(null);
				setReportFailed(false);
				setReportLoading(true);
				read({
					accountRef,
					range: "today"
				}, controller.signal).then((next) => {
					if (stopped) return;
					if (next.accountRef !== accountRef || next.period !== "today") throw new Error("History identity mismatch");
					setHistory({
						key: reportKey,
						report: next
					});
				}).catch(() => {
					if (!stopped && !controller.signal.aborted) {
						setHistory(null);
						setReportFailed(true);
					}
				}).finally(() => {
					if (!stopped) setReportLoading(false);
				});
				return () => {
					stopped = true;
					controller.abort();
				};
			}, [
				accountRef,
				analyticsReady,
				reportKey,
				canRead
			]);
			useLoadModels(state, actions.loadModels);
			const loadAccounts = (0, react.useRef)(actions.loadAccounts);
			loadAccounts.current = actions.loadAccounts;
			(0, react.useEffect)(() => {
				loadAccounts.current();
			}, []);
			(0, react.useEffect)(() => {
				if (accounts.length < 2) return;
				const timer = setInterval(() => {
					if (document.visibilityState !== "hidden") actions.refreshPool();
				}, 3e3);
				return () => clearInterval(timer);
			}, [accounts.length, actions.refreshPool]);
			const active = accounts.find((entry) => entry.apiKeyEnv === accountRef);
			const currentName = active === void 0 ? "" : active.name || t("accountDefault");
			const reading = usageStore ? quota?.reading : active;
			const usage = active?.enabled === false ? void 0 : reading?.usage;
			const usageUpdatedAt = reading?.updatedAt ?? 0;
			const refreshQuota = () => actions.loadAccounts();
			const usageNote = active?.enabled === false ? t("poolOff") : !usageStore || quota?.failure || active?.failed || state.accounts.failure === "read" ? t("usageUnavailable") : t("usageLoading");
			const today = report?.totals;
			const cacheRate = today === void 0 ? 0 : cacheHitRateOf(today);
			const showReportNote = report === null && active !== void 0 && canRead && state.enabled;
			const reportNote = reportLoading ? t("overviewLoading") : reportFailed ? t("analyticsFailed") : readAnalytics !== void 0 && !analyticsReady ? t("analyticsUnavailable") : t("overviewNoReport");
			const modelEntries = state.models.status === "ready" ? state.models.entries : void 0;
			const enabledModels = modelEntries?.filter((model) => isModelEnabled(model, state)).length ?? 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
					className: OverviewPage_module_css_default.kpis,
					"aria-busy": reportLoading,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Kpi, {
							label: t("overviewTodayRequests"),
							value: today === void 0 ? "—" : historyNumber(today.requests, locale),
							title: today === void 0 ? void 0 : historyNumber(today.requests, locale),
							foot: report ? dayText(new Date(report.generatedAt).toISOString().slice(0, 10), locale) + " UTC" : void 0
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Kpi, {
							label: t("overviewTodayTokens"),
							value: today === void 0 ? "—" : historyNumber(today.tokens, locale, true),
							title: today === void 0 ? void 0 : historyNumber(today.tokens, locale),
							foot: today === void 0 ? void 0 : t("overviewTokensFoot", {
								input: historyNumber(today.inputTokens, locale, true),
								output: historyNumber(today.outputTokens, locale, true)
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Kpi, {
							label: t("overviewCacheHitRate"),
							value: today === void 0 ? "—" : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [cacheRate.toFixed(1), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("em", {
								className: OverviewPage_module_css_default.kpiUnit,
								children: "%"
							})] }),
							foot: today === void 0 ? void 0 : t("overviewCacheFoot", { tokens: historyNumber(today.cacheReadTokens, locale, true) })
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Kpi, {
							label: t("overviewTodaySpend"),
							value: today === void 0 ? "—" : historyMoney(today.costMicroCents, locale),
							foot: today === void 0 ? void 0 : t("overviewSpendFoot")
						})
					]
				}),
				showReportNote ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: OverviewPage_module_css_default.note,
					role: reportLoading ? "status" : void 0,
					children: reportNote
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: OverviewPage_module_css_default.mainGrid,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: OverviewPage_module_css_default.card,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: OverviewPage_module_css_default.cardHead,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
									className: OverviewPage_module_css_default.cardTitle,
									children: t("poolPreview")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: OverviewPage_module_css_default.cardHeadActions,
									children: [accounts.length > 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AccountSelect, {
										size: "sm",
										accounts,
										value: accountRef,
										onChange: setPreview,
										label: t("analyticsAccountShort"),
										ariaLabel: t("poolPreview"),
										defaultName: t("accountDefault"),
										disabledLabel: t("poolOff")
									}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
										variant: "outline",
										size: "sm",
										onClick: () => {
											go("accounts");
										},
										children: t("overviewManageAccounts")
									})]
								})]
							}),
							accounts.length > 0 && !state.accounts.activeRef && !active ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: OverviewPage_module_css_default.note,
								children: t("singleMissing")
							}) : active === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: OverviewPage_module_css_default.onboard,
								"data-overview-onboarding": "",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
										className: OverviewPage_module_css_default.onboardTitle,
										children: t("overviewOnboardTitle")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: OverviewPage_module_css_default.onboardSub,
										children: t("overviewOnboardSub")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("ol", {
										className: OverviewPage_module_css_default.onboardSteps,
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: OverviewPage_module_css_default.stepNum,
												children: "1"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("overviewOnboardStep1") })] }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: OverviewPage_module_css_default.stepNum,
												children: "2"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("overviewOnboardStep2") })] }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: OverviewPage_module_css_default.stepNum,
												children: "3"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("overviewOnboardStep3") })] })
										]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: OverviewPage_module_css_default.onboardActions,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
											variant: "primary",
											size: "sm",
											onClick: () => {
												go("accounts");
											},
											children: t("overviewOnboardCta")
										})
									})
								]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: OverviewPage_module_css_default.accountHead,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: OverviewPage_module_css_default.avatar,
									"aria-hidden": "true",
									children: (active.name || t("accountDefault")).trim().charAt(0).toUpperCase()
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: OverviewPage_module_css_default.accountIdentity,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: OverviewPage_module_css_default.accountNameRow,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: OverviewPage_module_css_default.accountName,
											title: currentName,
											children: currentName
										})
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: OverviewPage_module_css_default.accountMeta,
										children: [
											pool.availability,
											" · ",
											t(active.configured === true ? "keyConfigured" : active.configured === false ? "keyMissing" : state.accounts.failure === "read" || active.failed ? "accountsStatusUnknown" : "usageLoading")
										]
									})]
								})]
							}), usage === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: OverviewPage_module_css_default.note,
								children: usageNote
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: OverviewPage_module_css_default.quotas,
								children: USAGE_WINDOWS.map((window) => {
									const item = usage[window];
									const level = quotaLevel(item);
									const percent = Math.min(100, item.percent);
									return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: OverviewPage_module_css_default.quotaMeta,
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: OverviewPage_module_css_default.quotaName,
												children: t(`usage_${window}`)
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: OverviewPage_module_css_default.quotaReset,
												children: resetCountdown(item.resetsAt, t)
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: OverviewPage_module_css_default.quotaPct,
												children: [item.percent, "%"]
											})
										]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: OverviewPage_module_css_default.bar,
										"data-level": level,
										role: "progressbar",
										"aria-valuemin": 0,
										"aria-valuemax": 100,
										"aria-valuenow": percent,
										"aria-label": t(`usage_${window}`) + " " + item.percent + "%",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: OverviewPage_module_css_default.barFill,
											style: { width: percent + "%" }
										})
									})] }, window);
								})
							})] }),
							active === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: OverviewPage_module_css_default.divider }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: OverviewPage_module_css_default.switchText,
									children: [accounts.length > 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: OverviewPage_module_css_default.switchTitle,
										title: t("poolRecent"),
										children: pool.activity
									}) : null, accounts.length > 1 || !pool.enabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: OverviewPage_module_css_default.switchHint,
										children: pool.status
									}) : null]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: OverviewPage_module_css_default.cardActions,
									children: [
										usageUpdatedAt === 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: OverviewPage_module_css_default.stamp,
											children: [
												t("usageLastUpdated"),
												" ",
												formatDateTime(usageUpdatedAt, locale, {
													hour: "2-digit",
													minute: "2-digit",
													second: "2-digit"
												})
											]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
											variant: "outline",
											size: "sm",
											disabled: state.accounts.refreshing,
											onClick: refreshQuota,
											children: t(state.accounts.refreshing ? "usageRefreshing" : "usageRefresh")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
											variant: "outline",
											size: "sm",
											onClick: () => {
												go("usage");
											},
											children: t("overviewOpenUsage")
										})
									]
								})
							] })
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: OverviewPage_module_css_default.stack,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: OverviewPage_module_css_default.card,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: OverviewPage_module_css_default.cardHead,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
										className: OverviewPage_module_css_default.cardTitle,
										children: t("overviewProviderStatus")
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: OverviewPage_module_css_default.switchRow,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: OverviewPage_module_css_default.switchText,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: OverviewPage_module_css_default.switchTitle,
											children: t("enabledLabel")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: OverviewPage_module_css_default.switchHint,
											children: state.enabled ? t("enabledHint") : t("enabledOff")
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Switch, {
										checked: state.enabled,
										label: t("enabledLabel"),
										disabled: !state.writable || state.saving || state.pickerSaving,
										onChange: (next) => {
											actions.setEnabled(next);
										}
									})]
								}),
								state.enabledFailed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: OverviewPage_module_css_default.failed,
									role: "alert",
									children: t("enabledFailed")
								}) : null
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: OverviewPage_module_css_default.card,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: OverviewPage_module_css_default.cardHead,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
										className: OverviewPage_module_css_default.cardTitle,
										children: t("overviewWorkspaceTitle")
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: OverviewPage_module_css_default.statRow,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: OverviewPage_module_css_default.statLabel,
										children: t("overviewWorkspaceModels")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: OverviewPage_module_css_default.statValue,
										children: modelEntries ? t("overviewWorkspaceModelsCount", {
											enabled: enabledModels,
											total: modelEntries.length
										}) : t("aboutNa")
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: OverviewPage_module_css_default.statRow,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: OverviewPage_module_css_default.statLabel,
										children: t("overviewWorkspaceTheme")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: OverviewPage_module_css_default.statValue,
										children: t(`appearanceTheme_${state.appliedAppearanceTheme}`)
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: OverviewPage_module_css_default.statRow,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: OverviewPage_module_css_default.statLabel,
										children: t("usageDisplayLabel")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: OverviewPage_module_css_default.statValue,
										children: t(`usageDisplay_${state.usageDisplay.text}`)
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: OverviewPage_module_css_default.cardActions,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
										variant: "outline",
										size: "sm",
										onClick: () => {
											go("models");
										},
										children: t("overviewOpenModels")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
										variant: "outline",
										size: "sm",
										onClick: () => {
											go("appearance");
										},
										children: t("overviewOpenAppearance")
									})]
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: OverviewPage_module_css_default.footnote,
					children: t("pageDataNote")
				})
			] });
		}
		// src/client/pages/UsagePage.tsx
		function toAccounts(entries) {
			return entries.map(({ id, name, apiKeyEnv, enabled }) => ({
				id,
				name,
				apiKeyEnv,
				enabled
			}));
		}
		function UsagePage(props) {
			const { state, actions } = props;
			const { analyticsReady, readAnalytics, usageStore } = actions.readers ?? {};
			const ready = useAnalyticsReady(analyticsReady);
			const request = useUsageNavigation();
			(0, react.useEffect)(() => {
				if (ready && readAnalytics) consumeUsageAccount(request);
			}, [
				ready,
				readAnalytics,
				request
			]);
			if (!ready || readAnalytics === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: Page_module_css_default.usagePage,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
					className: Page_module_css_default.usageUnavailable,
					role: "status",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: actions.t("analyticsUnavailable") })
				})
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: Page_module_css_default.usagePage,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsDashboard, {
					variant: "page",
					readAnalytics,
					usageStore,
					accounts: toAccounts(state.accounts.entries),
					activeRef: request.accountRef ?? state.accounts.activeRef,
					theme: state.appliedAppearanceTheme,
					t: actions.t,
					getLocale: actions.getLocale
				}, request.revision)
			});
		}
		// src/client/pages/Page.tsx
		function GoPage(props) {
			if (!hasSectionProps(props)) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HostSchemeProvider, {
				source: props.hostScheme,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Loaded, { seats: props })
			});
		}
		function Loaded({ seats }) {
			const state = seats.useOpencodeGo((snapshot) => snapshot);
			const tab = usePageTab();
			const tokens = useGoThemeTokens(state.appliedAppearanceTheme);
			const scroller = (0, react.useRef)(null);
			const tabsRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				scroller.current?.scrollTo?.({ top: 0 });
				tabsRef.current?.querySelector("[aria-selected=\"true\"]")?.scrollIntoView?.({
					block: "nearest",
					inline: "nearest"
				});
			}, [tab]);
			const view = {
				state,
				actions: seats,
				locale: seats.getLocale?.(),
				go: setPageTab
			};
			const statusText = state.enabled ? seats.t("pageStatusOn") : seats.t("pageStatusOff");
			const ready = state.status === "ready";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: Page_module_css_default.root,
				"data-opencode-go-page": "",
				"data-page-tab": tab,
				style: themeStyle(tokens),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: Page_module_css_default.scroller,
					ref: scroller,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: Page_module_css_default.page,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
								className: Page_module_css_default.head,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Page_module_css_default.headLead,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: Page_module_css_default.brandBadge,
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GoRowIcon, { size: 22 })
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: Page_module_css_default.headMain,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {
											className: Page_module_css_default.title,
											children: seats.t("pageTitle")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: Page_module_css_default.sub,
											children: seats.t("pageSubtitle")
										})]
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: Page_module_css_default.headActions,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: Page_module_css_default.statusChip,
										"data-on": state.enabled ? "true" : "false",
										title: statusText,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Page_module_css_default.statusDot,
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: Page_module_css_default.statusText,
											children: statusText
										})]
									})
								})]
							}),
							ready ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								ref: tabsRef,
								className: Page_module_css_default.tabs,
								role: "tablist",
								"aria-label": seats.t("pageTabsLabel"),
								children: PAGE_TABS.map((item, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "tab",
									id: tabId(item),
									"aria-selected": tab === item,
									"aria-controls": panelId(item),
									tabIndex: tab === item ? 0 : -1,
									className: Page_module_css_default.tab,
									onClick: () => {
										setPageTab(item);
									},
									onKeyDown: (event) => {
										const next = event.key === "ArrowLeft" ? PAGE_TABS[(index + PAGE_TABS.length - 1) % PAGE_TABS.length] : event.key === "ArrowRight" ? PAGE_TABS[(index + 1) % PAGE_TABS.length] : event.key === "Home" ? PAGE_TABS[0] : event.key === "End" ? PAGE_TABS[PAGE_TABS.length - 1] : void 0;
										if (next === void 0) return;
										event.preventDefault();
										setPageTab(next);
										document.getElementById(tabId(next))?.focus();
									},
									children: [seats.t(TAB_COPY[item]), item === "advanced" && state.dirty ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: Page_module_css_default.tabDot,
										title: seats.t("tabUnsaved"),
										"aria-hidden": "true"
									}) : null]
								}, item))
							}) : null,
							state.status === "loading" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: Page_module_css_default.statusNote,
								role: "status",
								children: seats.t("pageLoading")
							}) : null,
							state.status === "unavailable" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: Page_module_css_default.statusNote,
								children: seats.t("pageUnavailable")
							}) : null,
							ready ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: Page_module_css_default.body,
								role: "tabpanel",
								id: panelId(tab),
								"aria-labelledby": tabId(tab),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PageBoundary, {
									t: seats.t,
									onRetry: () => {
										setPageTab("overview");
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PageBody, {
										tab,
										view
									})
								})
							}, tab) : null,
							state.dirty || state.failed ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: Page_module_css_default.saveBar,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Page_module_css_default.saveNote,
									children: [
										state.failed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: Page_module_css_default.saveFailed,
											role: "alert",
											children: seats.t("savedFailed")
										}) : null,
										!state.writable ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: Page_module_css_default.saveReadOnly,
											children: seats.t("readOnly")
										}) : null,
										state.writable && state.dirty ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: Page_module_css_default.saveReadOnly,
											children: seats.t("tabUnsaved")
										}) : null
									]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: Page_module_css_default.saveActions,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
										variant: "primary",
										size: "md",
										disabled: !state.writable || !state.dirty || state.invalid || state.saving || state.pickerSaving,
										onClick: seats.save,
										children: state.saving ? seats.t("saving") : seats.t("save")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
										variant: "outline",
										size: "md",
										disabled: !state.writable || !state.dirty || state.saving,
										onClick: seats.discard,
										children: seats.t("discard")
									})]
								})]
							}) : null
						]
					})
				})
			});
		}
		function PageBody({ tab, view }) {
			switch (tab) {
				case "overview": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewPage, { ...view });
				case "usage": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UsagePage, { ...view });
				case "about": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AboutPage, { ...view });
				default: return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsPage, {
					tab,
					...view
				});
			}
		}
		function SettingsPage({ tab, state, actions, locale }) {
			useLoadModels(state, tab === "models" ? actions.loadModels : void 0);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: Page_module_css_default.settingsPage,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsContent, {
					tab,
					state,
					actions,
					locale,
					surface: "page"
				}), tab === "accounts" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: Page_module_css_default.footnote,
					children: actions.t("accountsPageHint")
				}) : null]
			});
		}
		const tabId = (tab) => `opencode-go-page-tab-${tab}`;
		const panelId = (tab) => `opencode-go-page-panel-${tab}`;
		var PageBoundary = class extends react.Component {
			constructor(props) {
				super(props);
				this.state = { failed: false };
			}
			static getDerivedStateFromError() {
				return { failed: true };
			}
			retry = () => {
				this.setState({ failed: false });
				this.props.onRetry();
			};
			render() {
				if (!this.state.failed) return this.props.children;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: Page_module_css_default.crash,
					role: "alert",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							className: Page_module_css_default.crashTitle,
							children: this.props.t("pageCrashTitle")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: Page_module_css_default.crashHint,
							children: this.props.t("pageCrashHint")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
							variant: "outline",
							size: "sm",
							onClick: this.retry,
							children: this.props.t("pageRetry")
						})
					]
				});
			}
		};
		// src/client/host-slots.ts
		const PAGE_PANEL_ID = "opencode-go";
		const SETTINGS_SECTION_ID = "opencode-go";
		const SETTINGS_SECTION_ICON_SLOT = "settings.section.icon";
		const SHELL_OVERLAY_SLOT = "shell.overlay";
		const SETTINGS_MODELS_FOOTER_SLOT = "settings.models.footer";
		const PAGE_SIDEBAR_ORDER = 2;
		// src/client/dsh-go-context.ts
		const ISLAND_MARKERS = ["__dshGoIsland"];
		function isDshGoIslandContext() {
			try {
				if (typeof globalThis === "undefined") return false;
				const scope = globalThis;
				return ISLAND_MARKERS.some((marker) => scope[marker] !== void 0);
			} catch {
				return false;
			}
		}
		function watchDshGoIsland(onIsland, options = {}) {
			if (isDshGoIslandContext()) {
				onIsland();
				return () => {};
			}
			const intervalMs = Math.max(20, options.intervalMs ?? 100);
			const timeoutMs = Math.max(intervalMs, options.timeoutMs ?? 5e3);
			const started = Date.now();
			let stopped = false;
			const stop = () => {
				if (stopped) return;
				stopped = true;
				clearInterval(timer);
			};
			const timer = setInterval(() => {
				if (stopped) return;
				if (isDshGoIslandContext()) {
					stop();
					onIsland();
					return;
				}
				if (Date.now() - started >= timeoutMs) stop();
			}, intervalMs);
			return stop;
		}
		// src/client/settings/NavIcon.tsx
		function installSettingsNavIcon(ctx) {
			return ctx.slots.inject(SETTINGS_SECTION_ICON_SLOT, () => ctx.slots.register({
				name: SETTINGS_SECTION_ICON_SLOT,
				id: SETTINGS_SECTION_ID
			}, ({ size }) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GoRowIcon, { size })));
		}
		// src/client/settings/navigation.ts
		const SETTINGS_NAV_ROW_SELECTOR = "[role=\"dialog\"] nav button";
		const SETTINGS_NAVIGATION_TIMEOUT_MS = 1500;
		const SETTINGS_TRIGGER_SELECTORS = ["[data-slot=\"settings.trigger\"]", "[data-slot=\"settings.launcher\"]"];
		function findSettingsNavRow(label, root = document) {
			const wanted = String(label ?? "").trim();
			if (wanted.length === 0) return void 0;
			for (const row of root.querySelectorAll(SETTINGS_NAV_ROW_SELECTOR)) if (String(row.textContent ?? "").trim() === wanted) return row;
		}
		function openSettingsSection(label, root = document) {
			const row = findSettingsNavRow(label, root);
			if (row === void 0) return false;
			row.click();
			return true;
		}
		function findSettingsTrigger(root = document) {
			for (const selector of SETTINGS_TRIGGER_SELECTORS) for (const anchor of root.querySelectorAll(selector)) {
				const button = anchor instanceof HTMLButtonElement ? anchor : anchor.closest("button") ?? anchor.querySelector("button");
				if (button !== void 0 && button !== null && !button.disabled) return button;
			}
		}
		function selectOverviewTab(root) {
			const tab = root.querySelector("#opencode-go-tab-overview");
			if (tab === null || tab.getAttribute("aria-selected") === "true") return;
			tab.click();
		}
		function waitFor(root, read, timeoutMs, signal) {
			const existing = read();
			if (existing !== void 0) return Promise.resolve(existing);
			if (signal?.aborted) return Promise.resolve(void 0);
			return new Promise((resolve) => {
				let settled = false;
				const finish = (value) => {
					if (settled) return;
					settled = true;
					observer?.disconnect();
					clearTimeout(timer);
					signal?.removeEventListener("abort", abort);
					resolve(value);
				};
				const check = () => {
					const found = read();
					if (found !== void 0) finish(found);
				};
				const abort = () => {
					finish(void 0);
				};
				const observer = typeof MutationObserver === "undefined" ? void 0 : new MutationObserver(check);
				observer?.observe(root instanceof Document ? root.documentElement ?? root : root, {
					childList: true,
					subtree: true,
					characterData: true,
					attributes: true
				});
				const timer = setTimeout(() => {
					finish(read());
				}, timeoutMs);
				signal?.addEventListener("abort", abort, { once: true });
				check();
			});
		}
		async function openSettingsDialog(root, timeoutMs, signal) {
			const trigger = findSettingsTrigger(root);
			if (!trigger) return false;
			if (trigger.getAttribute("aria-haspopup") !== "menu") {
				trigger.click();
				return true;
			}
			const expanded = () => trigger.getAttribute("aria-expanded") === "true";
			const wasOpen = expanded();
			const otherMenus = new Set(wasOpen ? [] : root.querySelectorAll("[role=\"menu\"]"));
			if (!wasOpen) trigger.click();
			const item = await waitFor(root, () => {
				if (!expanded()) return;
				for (const menu of root.querySelectorAll("[role=\"menu\"]")) {
					if (otherMenus.has(menu)) continue;
					const button = menu.querySelector("[data-icon=\"dsw-icon-settings-outline-regular\"]")?.closest("button[role=\"menuitem\"]");
					if (button && !button.disabled) return button;
				}
			}, timeoutMs, signal);
			if (!item || signal?.aborted) {
				if (!wasOpen && expanded()) trigger.click();
				return false;
			}
			item.click();
			return true;
		}
		async function openOpencodeGoSettings(options) {
			if (options.signal?.aborted || typeof document === "undefined" && options.root === void 0) return false;
			const root = options.root ?? document;
			const timeoutMs = options.timeoutMs ?? SETTINGS_NAVIGATION_TIMEOUT_MS;
			if (openSettingsSection(options.label, root)) {
				selectOverviewTab(root);
				return true;
			}
			try {
				if (options.open !== void 0) await options.open();
				else if (!await openSettingsDialog(root, timeoutMs, options.signal)) return false;
			} catch {
				return false;
			}
			const row = await waitFor(root, () => findSettingsNavRow(options.label, root), timeoutMs, options.signal);
			if (row === void 0 || options.signal?.aborted) return false;
			row.click();
			selectOverviewTab(root);
			await Promise.resolve();
			selectOverviewTab(root);
			return true;
		}
		// src/client/settings/ModelsEntry.module.css.js
		registerPluginStyle("dsh-opencode-go/src/client/settings/ModelsEntry.module.css", ".wZzsSG_card{box-sizing:border-box;border:1px solid var(--go-border);border-radius:var(--go-radius-card);background:var(--go-surface);color:var(--go-text);font-family:var(--go-font);flex-direction:column;gap:10px;padding:12px 14px;display:flex}.wZzsSG_head{align-items:center;gap:7px;min-height:22px;display:flex}.wZzsSG_logo{color:var(--go-accent);flex:none}.wZzsSG_title{color:var(--go-text);font-size:14px;font-weight:500;line-height:22px}.wZzsSG_entry{box-sizing:border-box;border:1px solid var(--go-border);border-radius:var(--go-radius-control);background:var(--go-surface-sunken);width:100%;color:var(--go-text);font:inherit;text-align:start;cursor:pointer;align-items:center;gap:10px;margin:0;padding:9px 12px;line-height:1.45;transition:border-color .12s,background .12s;display:flex}.wZzsSG_entry:hover{border-color:var(--go-border-elevated);background:var(--go-surface-2)}.wZzsSG_entry:focus-visible{outline:var(--go-focus-width) solid var(--go-accent);outline-offset:2px}.wZzsSG_text{flex-direction:column;gap:2px;min-width:0;display:flex}.wZzsSG_label{font-size:13px;font-weight:600}.wZzsSG_hint{color:var(--go-muted);font-size:12px}.wZzsSG_arrow{color:var(--go-muted);flex:none;margin-inline-start:auto}.wZzsSG_notice{color:var(--go-warning);margin:0;font-size:12px;line-height:1.45}@media (prefers-reduced-motion:reduce){.wZzsSG_entry{transition:none}}");
		var ModelsEntry_module_css_default = {
			"arrow": "wZzsSG_arrow",
			"card": "wZzsSG_card",
			"entry": "wZzsSG_entry",
			"head": "wZzsSG_head",
			"hint": "wZzsSG_hint",
			"label": "wZzsSG_label",
			"logo": "wZzsSG_logo",
			"notice": "wZzsSG_notice",
			"text": "wZzsSG_text",
			"title": "wZzsSG_title"
		};
		// src/client/settings/ModelsEntry.tsx
		function installSettingsModelsEntry(ctx, resolveCopy, resolveSectionLabel, hostScheme) {
			return ctx.slots.inject(SETTINGS_MODELS_FOOTER_SLOT, () => ctx.slots.register({
				name: SETTINGS_MODELS_FOOTER_SLOT,
				id: PROFILE_ENTRY_ID,
				order: 100
			}, () => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HostSchemeProvider, {
				source: hostScheme,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsModelsEntry, {
					resolveCopy,
					resolveSectionLabel
				})
			})));
		}
		function SettingsModelsEntry(props) {
			const copy = props.resolveCopy();
			const tokens = useGoThemeTokens("native");
			const [unavailable, setUnavailable] = (0, react.useState)(false);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: ModelsEntry_module_css_default.card,
				style: themeStyle(tokens),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: ModelsEntry_module_css_default.head,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GoRowIcon, {
							size: 15,
							className: ModelsEntry_module_css_default.logo
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: ModelsEntry_module_css_default.title,
							children: DISPLAY_NAME
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: ModelsEntry_module_css_default.entry,
						onClick: () => {
							setUnavailable(!openSettingsSection(props.resolveSectionLabel()));
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: ModelsEntry_module_css_default.text,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ModelsEntry_module_css_default.label,
								children: copy.open
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: ModelsEntry_module_css_default.hint,
								children: copy.hint
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: ModelsEntry_module_css_default.arrow,
							"aria-hidden": "true",
							children: "→"
						})]
					}),
					unavailable ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: ModelsEntry_module_css_default.notice,
						role: "status",
						children: copy.unavailable
					}) : null
				]
			});
		}
		// src/client/i18n/en.ts
		const en = {
			poolTitle: "Account management",
			accountMode: "Account mode",
			modeSingle: "Single account",
			modeSmart: "Smart routing",
			enableSmartRouting: "Enable smart routing",
			singleCurrent: "Current account",
			singleChoose: "Select an account",
			singleSelect: "Use {name} for all sessions",
			singleHint: "All sessions and agents use only the selected account. With “Use balance” enabled in Console, paid requests can continue after the plan limit.",
			singleMissing: "Requests paused. Select an account or enable smart routing.",
			singleRemove: "Removing this account pauses new requests in all sessions until you select another account.",
			singleSwitch: "Switch account for all sessions",
			singleSwitchHint: "All sessions and agents will use this account for future requests.",
			singleExhausted: "Plan limit reached. If “Use balance” is enabled in OpenCode Console, paid requests can draw from your balance.",
			poolHint: "Sessions and agents prioritize checked accounts with plan allowance left. When all reach their limits, accounts with “Use balance” enabled in Console can pay per request.",
			poolAvailability: "{ready}/{total} available",
			poolLoad: "{requests} in flight · {sessions} active sessions",
			poolRecent: "Active sessions in the last 5 minutes",
			poolOff: "Disabled",
			poolEnable: "Enable account {name}",
			poolIdle: "Idle",
			poolBusy: "In use",
			poolDuplicate: "Shares a key with {name}. Counted once.",
			poolCooling: "Rate limited · {seconds}s",
			poolQuota: "Quota exhausted · recheck in {seconds}s",
			poolCredential: "Credential rejected · recheck in {seconds}s",
			poolPaused: "Routing paused. All accounts are disabled.",
			poolPreview: "View account quota",
			poolUsed: "Pool average used",
			poolUsedShort: "Pool avg",
			poolAverageHint: "Each enabled, distinct key counts equally. Account limits may differ.",
			poolRemoveHint: "Remove “{name}”? Keys saved here are deleted. External references stay intact.",
			accountsTitle: "Accounts",
			accountsRefresh: "Refresh quota",
			accountsBlocked: "Wait for the current settings change to finish before changing accounts.",
			accountsEmpty: "Add an account to use OpenCode Go.",
			accountsWriteFailed: "Could not apply the account change. Your input is kept; please retry.",
			accountsReadFailed: "Could not read account status. Please refresh.",
			accountsRemoveKeyFailed: "The stored key could not be deleted, so the account was kept. Please retry.",
			accountsStatusUnknown: "Status unknown",
			accountDefault: "Default account",
			accountAdd: "Add account",
			accountRename: "Rename",
			accountReplaceKey: "Replace key",
			accountRemove: "Remove account",
			accountKeyShow: "Show API key",
			accountKeyHide: "Hide API key",
			accountName: "Account name",
			accountKeyHint: "Stored securely by the host credential service; never shown again.",
			accountConfirm: "Confirm",
			accountRemoveConfirm: "Remove",
			accountCancel: "Cancel",
			accountSwitchAction: "Switch",
			accountSwitchTitle: "Switch account",
			accountSwitchBack: "Back to usage",
			accountSwitchHint: "Use this account first for later requests in this conversation.",
			accountSwitchFailed: "Could not switch account. Please retry.",
			sidebarChooseAccount: "Choose quota account",
			sidebarSearchAccounts: "Search accounts",
			sidebarNoMatchingAccounts: "No matching accounts",
			sidebarReturnToMain: "Return to main account",
			accountSessionMain: "Main",
			sidebarAnalytics: "Open usage history",
			sidebarQuotaSetupHint: "Add an OpenCode Go account to see quota here.",
			sidebarQuotaConfigure: "Configure account",
			sidebarQuotaOpeningSettings: "Opening settings…",
			sidebarCredentialChecking: "Checking account…",
			sidebarCredentialFailed: "Could not read account status.",
			sidebarCredentialRetry: "Retry",
			sidebarQuotaFloat: "Float quota",
			sidebarQuotaDock: "Dock quota",
			sidebarQuotaCollapse: "Collapse floating quota",
			sidebarQuotaExpand: "Expand floating quota",
			sidebarQuotaDragHandle: "Drag header to move (arrow keys supported)",
			sidebarQuotaResizeHandle: "Resize floating quota width",
			settingsNavigationUnavailable: "Could not open settings. Open Settings → OpenCode Go manually.",
			accountFallbackQuota: "The current account reached its quota; switched to",
			accountFallbackRateLimit: "The current account was rate-limited; switched to",
			accountFallbackCredential: "The current key was unavailable or rejected; switched to",
			accountsSummaryEmpty: "No accounts yet",
			accountsDetails: "Details for {name}",
			accountsDetailsHide: "Hide details for {name}",
			usageResetMinutes: "resets in {minutes} min",
			usageResetHours: "resets in {hours} h",
			usageResetDays: "resets in {days} d",
			usageResetDue: "resets now",
			usageResetUnknown: "reset time unknown",
			usageResetCompactMinutes: "{minutes}m",
			usageResetCompactHours: "{hours}h",
			usageResetCompactDays: "{days}d",
			usageResetCompactDue: "now",
			usageResetCompactUnknown: "--",
			usageResetCompactPhrase: "resets in {time}",
			usageTitle: "OpenCode Go quota",
			usageRollingShort: "5h",
			usageWeekShort: "week",
			usageMonthShort: "mo",
			usage_rolling: "5 hours",
			usage_weekly: "Weekly",
			usage_monthly: "Monthly",
			usageResets: "Resets",
			usageLimited: "Limit reached",
			usageLoading: "Loading usage…",
			usageUnavailable: "Unavailable",
			usageStaleShort: "Last data",
			usageFallbackShort: "fallback",
			usageStaleHint: "Showing the last successful usage reading. Current usage may have changed.",
			usageRefreshFailed: "Refresh failed",
			usageLastUpdated: "Last updated",
			usageRetry: "Retry now",
			usageRefresh: "Refresh quota",
			usageRefreshing: "Refreshing…",
			analyticsOpen: "Usage dashboard",
			analyticsTitle: "Usage dashboard",
			analyticsSubtitle: "All workspace clients · UTC calendar days",
			analyticsClose: "Close usage history",
			analyticsRange: "Date range",
			analyticsRangeToday: "Today",
			analyticsRange7d: "7 days",
			analyticsRange30d: "30 days",
			analyticsRange90d: "90 days",
			analyticsAccount: "Viewing account",
			analyticsAccountShort: "Account",
			analyticsRangeSummary_today: "Today",
			analyticsRangeSummary_7d: "Last 7 days",
			analyticsRangeSummary_30d: "Last 30 days",
			analyticsRangeSummary_90d: "Last 90 days",
			analyticsActiveDaysRatio: "{active} / {total} active days",
			analyticsActiveToday: "Active today",
			analyticsNoActivityToday: "No activity today",
			analyticsNoAccounts: "Add an account to view workspace history.",
			analyticsRefresh: "Refresh history",
			analyticsRetry: "Try again",
			analyticsLoading: "Loading official workspace history…",
			analyticsEmpty: "No recorded usage in this range.",
			analyticsFailed: "Could not load workspace history.",
			analyticsRefreshed: "Updated",
			analyticsRefreshing: "Refreshing official history…",
			analyticsStale: "Refresh failed. Showing the last successful result for this account and range.",
			analyticsRequests: "Requests",
			analyticsTokens: "Tokens",
			analyticsTotalTokens: "Total tokens",
			analyticsNonCache: "Non-cache",
			analyticsSpend: "Usage amount",
			analyticsCacheHit: "Cache hit rate",
			analyticsInput: "Input",
			analyticsOutput: "Output",
			analyticsCacheRead: "Cache read",
			analyticsCacheWrite: "Cache write",
			analyticsDailyAverage: "Daily average",
			analyticsModelOne: "model",
			analyticsModels: "models",
			analyticsByDay: "Daily activity",
			analyticsPeak: "Peak {value} · {day}",
			analyticsExcludeCacheRead: "Exclude cache read",
			analyticsExcludeCacheReadHint: "Hide cache read to rescale input, output, and cache write trends.",
			analyticsShowAllSeries: "Show all",
			analyticsPinned: "Pinned",
			analyticsClearPin: "Clear pinned day",
			analyticsTokenMix: "Token composition",
			analyticsTokensMode: "Token breakdown",
			analyticsRequestsMode: "Request count",
			analyticsSpendMode: "Usage amount",
			analyticsLegendHint: "Click a series to hide or show it and rescale the chart.",
			analyticsChartHelp: "Arrow keys move between days. Click or tap to pin a day; Escape clears it.",
			analyticsByModel: "Model usage",
			analyticsClickRowHint: "Click a row for token breakdown",
			analyticsAllFields: "All columns",
			analyticsCompactFields: "Compact",
			analyticsModelShare: "Share",
			analyticsAvgPerReq: "Avg / req",
			analyticsDetails: "Model details",
			analyticsModel: "Model",
			analyticsPermission: "This key cannot read history. Check its Usage read permission in OpenCode Console.",
			analyticsCredentials: "The selected account has no usable key. Update it in account settings.",
			analyticsUnsupported: "History is available for the official OpenCode gateway. This account uses another gateway.",
			analyticsInvalid: "OpenCode returned an unreadable history response. Please retry.",
			analyticsQuota: "Live allowance",
			analyticsQuotaIdle: "Window idle",
			analyticsQuotaFailed: "Allowance unavailable",
			analyticsAmountHint: "Official usage amount is not a receipt or an extra charge for Go.",
			analyticsLagHint: "Daily summaries may lag recent requests.",
			analyticsKicker: "OpenCode Console",
			nav: "OpenCode Go",
			modelsEntryOpen: "Configure OpenCode models",
			modelsEntryHint: "Accounts, API keys, quota and model switches are managed on the OpenCode Go settings page.",
			modelsEntryUnavailable: "Could not open OpenCode Go settings. Choose OpenCode Go in the settings navigation.",
			titleLabel: "OpenCode Go",
			starProject: "Enjoying the plugin? Star it on GitHub",
			starProjectTitle: "Open the GitHub project in a new tab",
			enabledLabel: "Enable OpenCode Go",
			enabledHint: "Show OpenCode Go models in conversations.",
			enabledOff: "Off — models are hidden from the model picker.",
			enabledFailed: "Could not update the OpenCode Go switch. Please retry.",
			keyLabel: "API key",
			keyConfigured: "Configured",
			keyMissing: "No key",
			modelsLabel: "Available models",
			modelsGoTab: "Model catalog",
			modelsCatalogSubtitle: "Manage visibility, default reasoning effort, and soft context windows per model.",
			modelPreferences: "Model preferences",
			modelPreferencesShort: "Preferences",
			transportLabel: "Transport",
			transportHint: "WebSocket is preferred by default for supported sessions on the official Go gateway. Unsupported requests, failed connections and rejected continuations fall back to HTTP. If delivery is uncertain, the request is not sent again.",
			websocketLabel: "WebSocket",
			modelsGoSource: "Go model source",
			autoEnableNewModels: "Automatically enable new models",
			modelDefaultEffortLabel: "Default reasoning effort",
			modelDefaultEffortProvider: "Provider default",
			modelDefaultEffortHint: "Selected automatically by DSH when switching to this model. You can still override it per chat.",
			modelDefaultEffortBadgeTitle: "Default reasoning effort: {effort}",
			modelDefaultEffortFailed: "Could not update the default reasoning effort. Please retry.",
			autoEnableNewModelsHint: "Applies only to future catalog additions. Current models keep their settings.",
			modelsRefresh: "Refresh",
			modelsBatchMenu: "Batch",
			modelsBatchMenuLabel: "Batch model actions",
			modelsEnableAll: "Enable all",
			modelsDisableAll: "Disable all",
			modelsLoading: "Reading the gateway model list…",
			modelsFailed: "Could not read the gateway model list.",
			modelsStale: "Some model data could not be refreshed. Available cached data is still in use, including in conversation pickers.",
			modelsSourceFailed: "Refresh failed",
			modelsSourceCurrent: "Up to date",
			modelsSourceNeverFetched: "No successful fetch yet",
			modelsSourceUpdated: "Last successful check: {time}",
			modelsRefreshing: "Refreshing… Keeping the last fetched models visible.",
			modelsRefreshingShort: "Updating…",
			modelsEmpty: "No models are available from the gateway right now.",
			modelsBatchEnabled: "Enabled {count} models.",
			modelsBatchDisabled: "Disabled {count} models.",
			modelsBatchUndo: "Undo",
			modelsBatchDismiss: "Dismiss",
			modelsBudgetFootHint: "Custom budgets apply only to the current model and take effect when saved.",
			limitsFilterLabel: "Find a model",
			limitsFilterPlaceholder: "Search by model name or id…",
			limitsContext: "Context window",
			limitsOutput: "Max output",
			capacityMissing: "API did not provide a value",
			modalityLabel: "Input modalities",
			modalityText: "Text",
			modalityImage: "Image",
			modalityAudio: "Audio",
			modalityVideo: "Video",
			modalityPdf: "PDF",
			modalityUnknown: "Not declared",
			modalityUpstreamHint: "Declared upstream; this plugin currently forwards text and image attachments only.",
			priceLabel: "Price per 1M tokens",
			priceInput: "Input",
			priceOutput: "Output",
			priceCacheRead: "Cache read",
			priceCacheWrite: "Cache write",
			priceTier: "Above {context} tokens: {rates}",
			priceFree: "Free",
			priceMultiplier: "Base rates shown; peak multipliers apply in some periods.",
			priceUnpublished: "The gateway publishes no price for this model.",
			modelMultiplierFreeBadge: "Free",
			modelMultiplierFreeTitle: "Free in OpenCode Go (0 quota usage).",
			modelMultiplierTooltip: "Quota burn rate {rate} (lower uses less Go quota)",
			modelMultiplierBasisNote: "Go monthly allowance {allowance} · based on 1K input + 44K cache read + 450 output per turn (1.00× ≈ 50K turns/mo)",
			modelMultiplierPeakActiveNote: "Peak hours active ({factor}×): off-peak {offPeak} · peak {peak}",
			modelMultiplierPeakScheduleNote: "Off-peak {offPeak} · Peak {peak} ({factor}× during peak hours)",
			modelMultiplierDateChangeNote: "From {date}: {factor}× ({rate})",
			modelMultiplierTierNote: "Higher rates above {context} tokens",
			visibilityHint: "Model visibility changes apply immediately.",
			modelVisibleLabel: "Show {name} in conversations",
			configurationMissing: "Configuration missing",
			configurationMissingHint: "Usable gateway config is missing for this model. Refresh the list after upstream updates.",
			pickerFailed: "Could not update model visibility. Please retry.",
			deprecatedBadge: "Deprecated",
			deprecatedHint: "Marked deprecated upstream, still callable via this gateway.",
			newHint: "Released within the last seven UTC calendar days, according to /models.",
			newBadge: "NEW",
			releaseSource: "Release date: {date} · /models",
			modelDetails: "Model configuration",
			filterLabel: "Filter models",
			filterAll: "All",
			filterEnabled: "On",
			filterDisabled: "Off",
			filterNew: "New (7d)",
			filterDeprecated: "Deprecated",
			filterCustomized: "Customized",
			filterCustomizedHint: "Includes models with a saved custom context window or default reasoning effort.",
			modelsFilterSortBtn: "Filter & sort",
			modelsFilterSortLabel: "More filters and sorting",
			modelsMoreFiltersHeading: "More filters",
			modelsResetFilterSort: "Reset filters & sort",
			modelSortLabel: "Sort models",
			modelSortDefault: "Default order",
			modelSortMultiplier: "Quota burn rate (low → high)",
			modelSortContext: "Context window (high → low)",
			modelSortRelease: "Newest release",
			modelSortShort_multiplier: "Rate",
			modelSortShort_context: "Context",
			modelSortShort_release: "Newest",
			limitsNoMatches: "No models match “{query}”. Try a different name or id.",
			limitsNoFilterMatches: "No models match the current filter.",
			modelBudgetTitle: "Custom model budget",
			modelDetailsTabsLabel: "Model detail views",
			modelTabOverview: "Overview",
			modelTabOverviewLabel: "Model overview",
			modelTabBudget: "Custom budget",
			modelTabBudgetLabel: "Custom model budget",
			modelBudgetUnsaved: "Unsaved",
			modelStatusEnabled: "Enabled",
			modelStatusDisabled: "Disabled",
			modelCapabilitiesSection: "Capabilities",
			modelPricingSection: "Pricing",
			modelCatalogSpecs: "Catalog specs",
			modelCurrentBudget: "Context budget",
			modelBudgetSummaryDefault: "Using the catalog context window.",
			modelBudgetSummarySaved: "Using a custom soft context window for this model.",
			modelBudgetSummaryDirty: "The budget form has unsaved changes that take effect after saving.",
			modelBudgetAdjust: "Edit budget",
			modelBudgetContinue: "Continue editing",
			modelBudgetContextLabel: "Effective context",
			modelBudgetCatalogLimit: "Catalog limit",
			modelBudgetContextHelpAria: "About effective context",
			modelBudgetContextHint: "Controls DSH’s local context meter and auto-compaction window. Can tighten the catalog limit without capping the upstream model. Accepts values like 200, 200K, or 0.5M.",
			modelBudgetContextCap: "Max {value}",
			modelBudgetContextPlaceholder: "Default {value}",
			modelBudgetContextInvalid: "Enter a positive number, e.g. 200, 200K, or 0.5M.",
			modelBudgetContextUnitHint: "This field uses K units (1K = 1,000). Enter {suggested} for {tokens} tokens.",
			modelBudgetContextBelowMin: "Must be at least {value} ({tokens} tokens).",
			modelBudgetContextAboveCatalog: "Cannot exceed the catalog limit ({value}).",
			modelBudgetPresetDefault: "Default",
			modelBudgetContextPresetsAria: "Effective context presets",
			modelBudgetSave: "Save budget",
			modelBudgetCompactionNote: "DSH uses this effective context window for its context meter and built-in automatic compaction. Adjust the compaction ratio itself in DSH compaction settings.",
			modelBudgetSaved: "Saved.",
			modelBudgetResetDone: "Reset to default.",
			modelBudgetSaveFailed: "Save failed. Check the value and try again.",
			modelBudgetReset: "Reset to default",
			modelBudgetResetAria: "Reset custom context window for this model",
			advancedResetAll: "Reset defaults",
			sidebarEntryLabel: "Sidebar entry",
			sidebarEntrySummary: "Show an OpenCode Go entry in the sidebar to open the full console.",
			sidebarEntryFailed: "Could not update the sidebar entry. Please retry.",
			immediateWriteFailed: "Could not apply the change. Please retry.",
			advancedSaveHint: "Only settings here wait for Save; all other tabs apply immediately.",
			settingsTabsLabel: "Settings sections",
			settingsTabOverview: "General",
			settingsTabModels: "Models",
			settingsTabAppearance: "Appearance",
			settingsTabAdvanced: "Advanced",
			usageAppearanceReset: "Reset appearance",
			appearanceGroupTheme: "Theme",
			appearanceGroupComposer: "Input bar",
			appearanceGroupWorkspace: "Sidebar",
			appearanceGroupPicker: "Model picker",
			appearanceThemeLabel: "Interface theme",
			appearanceThemeHint: "Applies to all OpenCode Go surfaces.",
			appearanceImmediateNote: "Applies immediately",
			appearanceTheme_native: "DSH Native (default)",
			appearanceTheme_classic: "OpenCode Go Classic",
			appearanceThemeTag_native: "Follows host · Sans",
			appearanceThemeTag_classic: "Warm paper · Serif",
			appearanceSandboxTitle: "Live preview",
			appearanceSandboxNormal: "Normal",
			appearanceSandboxAlert: "High / Monthly",
			appearanceSandboxNormalToggle: "Normal",
			appearanceSandboxAlertToggle: "Monthly alert",
			appearanceSandboxAccount: "Primary",
			appearanceSandboxBackupAccount: "Backup",
			appearanceSandboxComposerHint: "Ask OpenCode Go…",
			appearanceSandboxMonthlyReadout: "Monthly · {percent}%",
			appearanceSidebarForecastPreview: "Est. {percent}%",
			appearancePillDesc_badge: "Dot and percentages",
			appearancePillDesc_concentric: "Outer 5h · inner week",
			appearancePillDesc_fill: "Fill tracks 5h · bottom line tracks week",
			appearancePillDesc_bars: "Mini 5h and week bars",
			appearancePillDesc_rings: "Left 5h · right week",
			usageDisplayOffNote: "Hidden — choose Auto or Always to enable.",
			usagePillLegendConcentric: "Outer 5h · Inner week",
			usagePillLegendRings: "Left 5h · Right week",
			showSidebarQuotaLabel: "Show quota in the sidebar",
			showSidebarQuotaSummary: "Dock or float account quotas in the sidebar.",
			showSidebarQuotaOffNote: "Sidebar quota is off.",
			sidebarQuotaStyleCollapsedHint: "Off · default layout: {style}",
			sidebarQuotaStyleExpand: "Preview layouts",
			sidebarQuotaStyleCollapse: "Hide layouts",
			showComposerUsageLabel: "Show usage below the input bar",
			showComposerUsageSummary: "Show current task tokens and estimated cost below the input bar; click for breakdown and today’s usage.",
			showComposerUsageHint: "Counts Go dialogue and compaction across this session, its subagents, and teams. Today reads the current account’s official history in UTC. On by default and independent of the input indicator.",
			composerUsagePreviewHint: "Preview below the composer, next to the host context meter",
			sidebarQuotaStyleLabel: "Quota window layout",
			sidebarQuotaStyleHint: "Layout when docked or floating.",
			sidebarQuotaStyle_segmented: "Segmented board",
			sidebarQuotaStyle_gauge: "Cycle gauge",
			sidebarQuotaStyle_compact: "Compact list",
			sidebarQuotaStyleTag_segmented: "Tabs · Three windows · Bars",
			sidebarQuotaStyleTag_gauge: "Monthly ring · Area trend · Bottom nav",
			sidebarQuotaStyleTag_compact: "Icon switch · Minimal rows",
			sidebarQuotaStylePreviewQuota: "Quota",
			sidebarQuotaStylePreviewTrend: "Trend",
			sidebarQuotaTabQuota: "Quota",
			sidebarQuotaTabTrend: "Trend",
			sidebarQuotaQuickNav: "Switch between quota and trend",
			sidebarQuotaMonthlyPlan: "Monthly plan",
			sidebarQuotaCycleRemaining: "This cycle · {reset}",
			sidebarQuotaForecastTitle: "Projected cycle end",
			sidebarQuotaForecastPending: "Collecting baseline",
			sidebarQuotaForecastPendingHint: "Used {percent}% this cycle · {reset}",
			sidebarQuotaForecastHitOne: "Projected to reach the cap in 1 day",
			sidebarQuotaForecastHit: "Projected to reach the cap in {days} days",
			sidebarQuotaForecastWithin: "Daily pace {pace}% · projected {total}%",
			sidebarQuotaTrendEmpty: "No usage history yet",
			sidebarQuotaTrendUnavailable: "Usage history is unavailable",
			sidebarQuotaTrendLoading: "Reading usage history…",
			sidebarQuotaTrendRetry: "Retry",
			sidebarQuotaTrendToday: "Today",
			sidebarQuotaTrendAverage: "Daily average",
			sidebarQuotaTrendMetricTokens: "Tokens",
			sidebarQuotaTrendMetricRequests: "Requests",
			sidebarQuotaTrendMetricSpend: "Spend",
			sidebarQuotaTrendRange7d: "7 days",
			sidebarQuotaTrendRange30d: "30 days",
			sidebarQuotaTrendUtc: "UTC",
			composerUsageLabel: "This session",
			composerUsageTitle: "Go usage",
			composerUsageSessionTab: "This session",
			composerUsageTodayTab: "Today",
			composerUsageLoading: "Reading usage…",
			composerUsageUnavailable: "Usage is unavailable",
			composerUsageRetry: "Retry",
			composerUsageNoGo: "No Go usage in this session yet",
			composerUsageRequests: "Requests",
			composerUsageTurns: "Turns",
			composerUsageCacheHit: "Cache hit",
			composerUsageUncachedInput: "Uncached input",
			composerUsageCacheRead: "Cache read",
			composerUsageCacheWrite: "Cache write",
			composerUsageOutput: "Output",
			composerUsageReasoning: "Reasoning",
			composerUsageTotal: "Total tokens",
			composerUsageEstimateHint: "Estimated at current prices",
			composerUsagePartialCost: "Partial estimate · missing usage or pricing",
			composerUsageNoCost: "Usage or pricing unavailable",
			composerUsageOfficialCost: "Official account usage",
			composerUsageSessionStart: "Counting since",
			composerUsageTodayHint: "Official usage for the current account today; days roll over in UTC.",
			composerUsageNotAdditive: "Covers Go dialogue and compaction across this task; excludes non-Go models, failed attempts, and account attribution. Do not add with Today (UTC).",
			composerUsageOpenDetails: "View full details",
			composerUsageUnconfigured: "No account configured",
			composerUsageTodayEmpty: "No usage today",
			composerUsageRefresh: "Refresh usage",
			composerUsagePerTurn: "Tokens by turn",
			composerUsageTurnLabel: "Turn {turn}",
			composerUsageSessionSource: "Go dialogue & compaction in this task",
			composerUsageLast7: "Last 7 days",
			composerUsageTaskLabel: "Task",
			composerUsageTaskTotal: "Task total",
			composerUsageSessionCount: "{count} sessions",
			composerUsagePeakExtra: "Incl. peak ≈{peak} (base ≈{base})",
			composerUsageMainSession: "Main",
			composerUsageTeamGroup: "Agent team",
			composerUsageSubagentsGroup: "Subagents",
			composerUsageOtherSubagentsGroup: "Other subagents",
			composerUsageTeamMembers: "{count} members",
			composerUsageBranchCount: "{count} branches",
			composerUsageShareCost: "Cost share",
			composerUsageShareTokens: "Token share",
			composerUsageShareTokensPartial: "partial pricing",
			composerUsageMaxDepth: "Maximum inspection depth ({max}) reached",
			composerUsageAlreadyViewing: "Already in current view path",
			composerUsageBranchesExpand: "Show all ({count})",
			composerUsageBranchesCollapse: "Show fewer",
			composerUsageCompaction: "Context compaction",
			composerUsageCompactionCalls: "{count}×",
			composerUsageCompactionInclChildren: "incl. child sessions",
			composerUsageDescendantsBadge: "+{count} nested",
			composerUsageBranchExternal: "External",
			composerUsageBranchMissing: "Unavailable",
			composerUsageBranchRunning: "Running",
			composerUsageTaskPending: "Pending",
			composerUsageTaskInProgress: "In progress",
			composerUsageTaskCompleted: "Completed",
			composerUsageMainDetails: "Main session details (turns & tokens)",
			composerUsageBreadcrumbRoot: "Root",
			composerUsageBack: "Back",
			composerUsageBranchesTruncated: "Showing top {shown} of {total} branches by usage; totals include all counted sessions.",
			composerUsageGapTitle: "Incomplete coverage",
			composerUsageGapUnpricedModel: "Model {detail} is missing pricing ({count} call(s))",
			composerUsageGapUnpricedModelNoDetail: "{count} more model(s) missing pricing",
			composerUsageGapMissingUsage: "{count} call(s) missing token usage",
			composerUsageGapExternalSubagent: "{count} external subagent(s) have no local log",
			composerUsageGapSessionUnavailable: "{count} child session log(s) unavailable",
			composerUsageGapSessionCorrupt: "{count} child session log(s) unreadable or unsupported",
			composerUsageGapTruncated: "Subagent tree limit reached; {count} branch/node(s) omitted",
			showSidebarQuotaHint: "Card when expanded, icon when collapsed. It can float, be dragged by its header and resized from either edge; the layout is remembered on this device. Refreshes every minute.",
			showModelMultiplierLabel: "Show quota burn rate in the model picker",
			showModelMultiplierSummary: "Show each model’s estimated Go quota burn rate (lower uses less quota) and peak-hour multiplier.",
			showModelMultiplierHint: "Calculated from token prices, peak multipliers, and each model’s Go monthly allowance. Turn off to hide the badge if it collides with other model badges.",
			usagePillStyleLabel: "Input quota style",
			usagePillStylePreviewHint: "Pick a style for the input indicator.",
			usagePillStyle_badge: "Badge (default)",
			usagePillStyle_concentric: "Concentric rings",
			usagePillStyle_fill: "Level fill",
			usagePillStyle_bars: "Dual mini-bars",
			usagePillStyle_rings: "Minimal rings",
			usagePanelStyleLabel: "Quota popover style",
			usagePanelStyleHint: "Popover and floating switcher style.",
			usagePanelStyle_precision: "Precision",
			usagePanelStyle_tonal: "Soft tonal",
			usagePanelStyle_segmented: "Segmented",
			usagePanelStyleTag_precision: "Ticked rail · Mono-hue · Accent bar",
			usagePanelStyleTag_tonal: "Inner card · Soft trio · Mini bars",
			usagePanelStyleTag_segmented: "20-cell meter · Crisp lines · Minimal",
			accountSwitchPopoverTitle: "Switch session account",
			accountSwitchCount: "{count} available",
			usagePillBorderLabel: "Show border",
			usagePillBorderSummary: "Outer frame and background fill.",
			usagePillMonthlyBorderLabel: "Monthly usage border",
			usagePillMonthlyBorderSummary: "How monthly usage is shown on the pill frame.",
			usagePillMonthlyBorderHint: "Off hides it; Always draws monthly progress around the pill; Alert draws it only above 50%. Colors shift from green to yellow to red.",
			usagePillMonthlyBorder_off: "Off",
			usagePillMonthlyBorder_always: "Always on",
			usagePillMonthlyBorder_alert: "Alert",
			groupConnection: "Connection and diagnostics",
			groupCacheTimeouts: "Cache and timeouts",
			groupRetryPolicy: "Request retry",
			usageDisplayLabel: "Usage display",
			usageDisplaySummary: "When the quota indicator is shown.",
			usageDisplayHint: "Auto shows only for OpenCode Go models; Always keeps it visible; Off hides it and stops polling (refreshes every minute).",
			usageDisplay_auto: "Auto",
			usageDisplay_always: "Always",
			usageDisplay_off: "Off",
			baseURLLabel: "Go gateway URL",
			baseURLHint: "Official gateway selects protocol endpoints automatically; custom gateways use this prefix.",
			proxyURLLabel: "Proxy address",
			proxyURLHint: "HTTP(S) or SOCKS5 proxy for requests, catalog and quota queries; leave empty for direct.",
			proxyURLInvalid: "Enter an http://, https:// or socks5:// proxy address without a path, query or fragment.",
			refreshMinutesLabel: "Catalog cache (minutes)",
			refreshMinutesHint: "How long the model catalog stays cached; opening settings or refreshing re-checks immediately.",
			streamIdleTimeoutMsLabel: "Stream idle timeout (ms)",
			streamIdleTimeoutMsHint: "Max silence between stream events before failing the request.",
			requestPreparationTimeoutMsLabel: "Request preparation timeout (ms)",
			requestPreparationTimeoutMsHint: "Timeout for route discovery, credentials and image preparation before dispatch.",
			requestTimeoutMsLabel: "Request timeout (ms)",
			requestTimeoutMsHint: "Overall request deadline including discovery, image prep and account fallback.",
			retryModeLabel: "Retry mode",
			retryModeHint: "Normal limits retries for temporary failures. Always keeps retrying. In single account mode, quota errors from the gateway stop retries.",
			retryMode_normal: "Normal",
			retryMode_always: "Always",
			retryMaxRetriesLabel: "Max retries",
			retryMaxRetriesHint: "Max retry attempts after a failure in Normal mode (0 disables retries).",
			retryMaxDelayMsLabel: "Max retry delay (ms)",
			retryMaxDelayMsHint: "In Normal mode, DSH stops retrying if Retry-After exceeds this cap. The cap must be at least the initial delay.",
			retryStreamClosedLabel: "Auto-retry interrupted streams",
			retryStreamClosedHint: "Automatically retry when a WebSocket or SSE stream drops mid-response (STREAM_CLOSED) in Normal mode; turn off to pause and resume manually.",
			retryStreamClosedOn: "On",
			retryStreamClosedOff: "Off",
			invalidRetryStreamClosedDetail: "Keep at least one retryable error code in Normal mode.",
			overridden: "Customized",
			tabIssue: "Attention needed",
			tabUnsaved: "Unsaved changes",
			reset: "Reset to default",
			invalidValue: "Not a valid value",
			invalidUrlDetail: "Enter an http:// or https:// URL without credentials, query or fragment.",
			invalidIntRangeDetail: "Enter a whole number between {min} and {max}.",
			invalidIntMinDetail: "Enter a whole number of at least {min}.",
			invalidNumberRangeDetail: "Enter a number between {min} and {max}.",
			invalidRetryMaxDelayDetail: "Must be at least the initial retry delay ({min} ms) and at most {max} ms.",
			advancedDefaultValue: "Default: {value}",
			advancedDefaultEmpty: "Default: empty",
			advancedResetField: "Reset {label} to default",
			advancedUnitApprox: "≈ {value}",
			advancedUnitSeconds: "{value} s",
			advancedUnitMinutes: "{value} min",
			advancedUnitHours: "{value} h",
			advancedUnitDays: "{value} d",
			probeConnection: "Test connection",
			probeTesting: "Testing…",
			probeHint: "Test draft gateway and proxy reachability via /models (no API key sent).",
			probeGoLabel: "Go gateway",
			probeOk: "{latency} ms · {count} models",
			probeFailed: "Failed: {error}",
			save: "Save",
			discard: "Discard",
			saving: "Saving…",
			savedFailed: "The last save did not land as staged; correct the values or discard.",
			readOnly: "The settings document is read-only in this deployment.",
			settingsLoading: "Reading the OpenCode Go settings…",
			unavailable: "The OpenCode Go settings are not served in this deployment.",
			navLabel: "OpenCode Go",
			pageStatusOn: "Service enabled",
			pageStatusOff: "Service disabled",
			pageTitle: "OpenCode Go",
			pageSubtitle: "Official gateway console",
			pageTabsLabel: "OpenCode Go pages",
			tabOverview: "Overview",
			tabUsage: "Usage",
			tabAccounts: "Accounts",
			tabModels: "Models",
			tabAppearance: "Appearance",
			tabAdvanced: "Advanced",
			tabAbout: "About",
			pageLoading: "Reading OpenCode Go…",
			pageUnavailable: "The OpenCode Go page is not served in this deployment.",
			pageCrashTitle: "This page could not render",
			pageCrashHint: "Reopen the page from the sidebar; if it keeps failing, check the diagnostics.",
			pageRetry: "Try again",
			openFullPage: "Open full page",
			pageDataNote: "Data comes from OpenCode Console; daily summaries may lag.",
			overviewTodayRequests: "Requests today",
			overviewTodayTokens: "Tokens today",
			overviewCacheHitRate: "Cache hit rate",
			overviewTodaySpend: "Usage amount today",
			overviewTokensFoot: "Input {input} · Output {output}",
			overviewCacheFoot: "{tokens} cached tokens",
			overviewSpendFoot: "Official usage amount · not an extra charge",
			overviewManageAccounts: "Manage accounts",
			overviewOpenUsage: "Open usage dashboard",
			overviewProviderStatus: "Provider status",
			overviewWorkspaceTitle: "Models & appearance",
			overviewWorkspaceModels: "Catalog models",
			overviewWorkspaceModelsCount: "{enabled}/{total} enabled",
			overviewWorkspaceTheme: "Active theme",
			overviewOpenModels: "Configure models",
			overviewOpenAppearance: "Appearance",
			overviewOnboardTitle: "Get started with OpenCode Go",
			overviewOnboardSub: "Connect an account to see live quota windows, enable models and track workspace usage.",
			overviewOnboardStep1: "Add your OpenCode Go API key.",
			overviewOnboardStep2: "Select the models shown in conversations and review their context and output limits.",
			overviewOnboardStep3: "Monitor 5-hour, weekly and monthly quotas from the input bar or sidebar.",
			overviewOnboardCta: "Add first account",
			overviewNoReport: "No usage recorded in this range yet.",
			overviewLoading: "Reading account and usage data…",
			analyticsUnavailable: "Usage history is unavailable in this session.",
			accountsPageHint: "Keys are stored by the host credential service and are never read back.",
			aboutTitle: "About",
			aboutPackage: "Package",
			aboutHost: "Supported DSH versions",
			aboutEntry: "Sidebar entry",
			aboutBuild: "Build",
			aboutDiagnostics: "Diagnostics",
			aboutCopyDiagnostics: "Copy diagnostics",
			aboutCopiedDiagnostics: "Copied",
			aboutCopyFailed: "Copy failed",
			aboutExportHint: "Contains version, configuration flags, account counts and errors — never API keys.",
			aboutRepo: "Repository",
			aboutDocs: "Documentation",
			aboutReleases: "Releases",
			aboutOk: "Available",
			aboutOff: "Unavailable",
			aboutNa: "Not reported",
			aboutHistory: "Console history",
			aboutLastRefresh: "Last refresh",
			aboutEntryValue: "Shown in sidebar",
			aboutEntryHidden: "off · enable it in settings"
		};
		// src/client/i18n/zh.ts
		const zh = {
			poolTitle: "账号管理",
			accountMode: "账号模式",
			modeSingle: "单账号",
			modeSmart: "智能路由",
			enableSmartRouting: "开启智能路由",
			singleCurrent: "当前使用",
			singleChoose: "请选择账号",
			singleSelect: "所有会话使用 {name}",
			singleHint: "所有会话和子智能体只用选中的账号。套餐用完后，若已在 Console 开启「使用余额」，可按量付费继续使用。",
			singleMissing: "已暂停请求。请选择一个账号，或开启智能路由。",
			singleRemove: "删除后，所有会话将暂停发送新请求，直到你重新选择账号。",
			singleSwitch: "切换所有会话的账号",
			singleSwitchHint: "所有会话和子智能体的后续请求都将使用选中的账号。",
			singleExhausted: "套餐额度已用完。若已在 OpenCode Console 开启「使用余额」，后续付费请求可从余额扣费。",
			poolHint: "会话和智能体优先使用勾选账号中的剩余套餐额度。套餐都用完后，已在 Console 开启「使用余额」的账号可按量付费。",
			poolAvailability: "{ready}/{total} 可用",
			poolLoad: "{requests} 个请求进行中 · {sessions} 个活跃会话",
			poolRecent: "活跃会话按最近 5 分钟统计",
			poolOff: "已停用",
			poolEnable: "启用账号 {name}",
			poolIdle: "空闲",
			poolBusy: "使用中",
			poolDuplicate: "与「{name}」共用 Key，仅计一次",
			poolCooling: "限流冷却 · {seconds} 秒",
			poolQuota: "额度耗尽 · {seconds} 秒后复查",
			poolCredential: "凭据异常 · {seconds} 秒后复查",
			poolPaused: "没有启用的账号，已暂停调度。",
			poolPreview: "查看账号额度",
			poolUsed: "账号池平均已用",
			poolUsedShort: "池均已用",
			poolAverageHint: "按启用的独立 Key 等权计算，各账号实际额度可能不同。",
			poolRemoveHint: "删除「{name}」？本页保存的 Key 会同步清除，外部引用不受影响。",
			accountsTitle: "账号",
			accountsRefresh: "刷新额度",
			accountsBlocked: "请等待当前设置保存完成，再切换或修改账号。",
			accountsEmpty: "添加账号后即可使用 OpenCode Go。",
			accountsWriteFailed: "账号修改未生效，输入已保留，请重试。",
			accountsReadFailed: "未能读取账号状态，请刷新重试。",
			accountsRemoveKeyFailed: "未能删除已保存的 Key，账号暂时保留，请重试。",
			accountsStatusUnknown: "状态未知",
			accountDefault: "默认账号",
			accountAdd: "添加账号",
			accountRename: "重命名",
			accountReplaceKey: "替换 Key",
			accountRemove: "删除账号",
			accountKeyShow: "显示 API Key",
			accountKeyHide: "隐藏 API Key",
			accountName: "账号名称",
			accountKeyHint: "由宿主凭据服务安全保存，页面不回显明文。",
			accountConfirm: "确认",
			accountRemoveConfirm: "确认删除",
			accountCancel: "取消",
			accountSwitchAction: "切换",
			accountSwitchTitle: "切换账号",
			accountSwitchBack: "返回额度",
			accountSwitchHint: "本会话的后续请求会优先使用此账号。",
			accountSwitchFailed: "账号切换未生效，请重试。",
			sidebarChooseAccount: "选择额度账号",
			sidebarSearchAccounts: "搜索账号",
			sidebarNoMatchingAccounts: "没有匹配的账号",
			sidebarReturnToMain: "返回主力",
			accountSessionMain: "主力",
			sidebarAnalytics: "打开用量历史",
			sidebarQuotaSetupHint: "添加 OpenCode Go 账号后即可在此查看额度。",
			sidebarQuotaConfigure: "去配置账号",
			sidebarQuotaOpeningSettings: "正在打开设置…",
			sidebarCredentialChecking: "正在检查账号…",
			sidebarCredentialFailed: "未能读取账号状态。",
			sidebarCredentialRetry: "重试",
			sidebarQuotaFloat: "浮动额度",
			sidebarQuotaDock: "停靠额度",
			sidebarQuotaCollapse: "收起为精简浮窗",
			sidebarQuotaExpand: "展开完整浮窗",
			sidebarQuotaDragHandle: "拖动标题栏移动（支持方向键）",
			sidebarQuotaResizeHandle: "调整浮窗宽度",
			settingsNavigationUnavailable: "无法打开设置，请手动进入「设置 → OpenCode Go」。",
			accountFallbackQuota: "当前账号额度耗尽，已自动切换为：",
			accountFallbackRateLimit: "当前账号触发请求限流，已自动切换为：",
			accountFallbackCredential: "当前 Key 不可用或被拒绝，已自动切换为：",
			accountsSummaryEmpty: "尚未添加账号",
			accountsDetails: "{name} 的详情",
			accountsDetailsHide: "收起 {name} 的详情",
			usageResetMinutes: "{minutes} 分钟后重置",
			usageResetHours: "{hours} 小时后重置",
			usageResetDays: "{days} 天后重置",
			usageResetDue: "即将重置",
			usageResetUnknown: "重置时间未知",
			usageResetCompactMinutes: "{minutes}m",
			usageResetCompactHours: "{hours}h",
			usageResetCompactDays: "{days}d",
			usageResetCompactDue: "即将",
			usageResetCompactUnknown: "--",
			usageResetCompactPhrase: "{time} 后重置",
			usageTitle: "OpenCode Go 额度",
			usageRollingShort: "5小时",
			usageWeekShort: "周",
			usageMonthShort: "月",
			usage_rolling: "5 小时",
			usage_weekly: "每周",
			usage_monthly: "每月",
			usageResets: "重置于",
			usageLimited: "已达限额",
			usageLoading: "正在读取用量…",
			usageUnavailable: "暂不可用",
			usageStaleShort: "上次数据",
			usageFallbackShort: "已回退",
			usageStaleHint: "当前显示上次成功读取的用量，实际用量可能已变化。",
			usageRefreshFailed: "刷新失败",
			usageLastUpdated: "更新于",
			usageRetry: "立即重试",
			usageRefresh: "刷新额度",
			usageRefreshing: "正在刷新…",
			analyticsOpen: "用量看板",
			analyticsTitle: "用量看板",
			analyticsSubtitle: "包含工作区内所有客户端 · 按 UTC 日统计",
			analyticsClose: "关闭用量历史",
			analyticsRange: "时间范围",
			analyticsRangeToday: "今天",
			analyticsRange7d: "7 天",
			analyticsRange30d: "30 天",
			analyticsRange90d: "90 天",
			analyticsAccount: "查看账号",
			analyticsAccountShort: "账号",
			analyticsRangeSummary_today: "今日统计",
			analyticsRangeSummary_7d: "近 7 天统计",
			analyticsRangeSummary_30d: "近 30 天统计",
			analyticsRangeSummary_90d: "近 90 天统计",
			analyticsActiveDaysRatio: "{active} / {total} 天活跃",
			analyticsActiveToday: "今日活跃",
			analyticsNoActivityToday: "今日暂无记录",
			analyticsNoAccounts: "添加账号后即可查看工作区的用量历史。",
			analyticsRefresh: "刷新历史",
			analyticsRetry: "重试",
			analyticsLoading: "正在读取官方工作区历史…",
			analyticsEmpty: "所选区间暂无已记录的用量。",
			analyticsFailed: "无法读取工作区用量历史。",
			analyticsRefreshed: "更新于",
			analyticsRefreshing: "正在刷新官方历史…",
			analyticsStale: "刷新失败，以下为当前账号与区间上次成功读取的结果。",
			analyticsRequests: "请求数",
			analyticsTokens: "Token",
			analyticsTotalTokens: "总 Token",
			analyticsNonCache: "非缓存",
			analyticsSpend: "用量金额",
			analyticsCacheHit: "缓存命中率",
			analyticsInput: "输入",
			analyticsOutput: "输出",
			analyticsCacheRead: "缓存读",
			analyticsCacheWrite: "缓存写",
			analyticsDailyAverage: "日均",
			analyticsModelOne: "个模型",
			analyticsModels: "个模型",
			analyticsByDay: "每日活动",
			analyticsPeak: "峰值 {value} · {day}",
			analyticsExcludeCacheRead: "仅看非缓存读",
			analyticsExcludeCacheReadHint: "隐藏缓存读，放大查看真实输入与输出趋势",
			analyticsShowAllSeries: "显示全部",
			analyticsPinned: "已固定",
			analyticsClearPin: "清除固定日期",
			analyticsTokenMix: "Token 构成比例",
			analyticsTokensMode: "Token 构成",
			analyticsRequestsMode: "请求数",
			analyticsSpendMode: "用量金额",
			analyticsLegendHint: "点击图例可隐藏或显示对应序列，Y 轴将自动重新缩放。",
			analyticsChartHelp: "方向键切换日期；点击或轻触固定一天，Escape 取消选择。",
			analyticsByModel: "模型用量",
			analyticsClickRowHint: "点击行展开细分",
			analyticsAllFields: "全部字段",
			analyticsCompactFields: "精简字段",
			analyticsModelShare: "占比",
			analyticsAvgPerReq: "单次均值",
			analyticsDetails: "模型明细",
			analyticsModel: "模型",
			analyticsPermission: "该 Key 无法读取历史，请在 OpenCode Console 检查 Usage 读取权限。",
			analyticsCredentials: "所选账号没有可用 Key，请在账号设置中更新。",
			analyticsUnsupported: "历史查询仅支持 OpenCode 官方网关，当前账号使用了其他网关。",
			analyticsInvalid: "OpenCode 返回的历史数据无法解析，请重试。",
			analyticsQuota: "实时额度",
			analyticsQuotaIdle: "当前窗口空闲",
			analyticsQuotaFailed: "额度暂不可用",
			analyticsAmountHint: "官方用量金额仅供参考，实际扣款以账单为准。",
			analyticsLagHint: "每日汇总可能延迟。",
			analyticsKicker: "OpenCode Console",
			nav: "OpenCode Go",
			modelsEntryOpen: "配置 OpenCode 模型",
			modelsEntryHint: "账号、API Key、额度与模型开关都在 OpenCode Go 设置页管理。",
			modelsEntryUnavailable: "没能打开 OpenCode Go 设置。请在设置导航里选择 OpenCode Go。",
			titleLabel: "OpenCode Go",
			starProject: "喜欢这个插件？去 GitHub 点个 Star",
			starProjectTitle: "在新标签页打开 GitHub 项目",
			enabledLabel: "启用 OpenCode Go",
			enabledHint: "在会话中启用 OpenCode Go 模型。",
			enabledOff: "已关闭，相关模型已从模型选择器隐藏。",
			enabledFailed: "OpenCode Go 开关未更新，请重试。",
			keyLabel: "API Key",
			keyConfigured: "已配置",
			keyMissing: "未配置",
			modelsLabel: "可用模型",
			modelsGoTab: "模型目录",
			modelsCatalogSubtitle: "按模型管理显示、默认思考强度与有效上下文预算。",
			modelPreferences: "模型偏好",
			modelPreferencesShort: "偏好",
			transportLabel: "传输协议",
			transportHint: "默认优先通过 WebSocket 增量传输会话历史。不支持、连接失败或网关拒绝续接时，自动改用 HTTP。若无法确认请求是否已执行，则不自动重发。",
			websocketLabel: "WebSocket",
			modelsGoSource: "Go 模型源",
			autoEnableNewModels: "自动启用新模型",
			modelDefaultEffortLabel: "默认思考强度",
			modelDefaultEffortProvider: "跟随服务商默认",
			modelDefaultEffortHint: "切换到该模型时由 DSH 自动选中此档位，在具体会话中仍可随时临时调整。",
			modelDefaultEffortBadgeTitle: "默认思考强度：{effort}",
			modelDefaultEffortFailed: "默认思考强度未更新，请重试。",
			autoEnableNewModelsHint: "仅影响以后加入目录的模型。现有模型的开关保持不变。",
			modelsRefresh: "刷新",
			modelsBatchMenu: "批量",
			modelsBatchMenuLabel: "模型批量操作",
			modelsEnableAll: "全部开启",
			modelsDisableAll: "全部关闭",
			modelsLoading: "正在读取网关模型列表…",
			modelsFailed: "未能读取网关模型列表。",
			modelsStale: "部分模型数据刷新失败，正在继续使用可用的缓存配置；会话选择器也使用这份数据。",
			modelsSourceFailed: "刷新失败",
			modelsSourceCurrent: "已更新",
			modelsSourceNeverFetched: "尚未成功获取",
			modelsSourceUpdated: "上次成功检查：{time}",
			modelsRefreshing: "正在刷新，暂时保留上次获取的模型。",
			modelsRefreshingShort: "更新中…",
			modelsEmpty: "网关当前没有可用模型。",
			modelsBatchEnabled: "已开启 {count} 个模型。",
			modelsBatchDisabled: "已关闭 {count} 个模型。",
			modelsBatchUndo: "撤销",
			modelsBatchDismiss: "关闭提示",
			modelsBudgetFootHint: "自定义预算仅影响当前模型，保存后生效。",
			limitsFilterLabel: "查找模型",
			limitsFilterPlaceholder: "按模型名称或 ID 搜索…",
			limitsContext: "上下文窗口",
			limitsOutput: "最大输出",
			capacityMissing: "API 未提供",
			modalityLabel: "输入模态",
			modalityText: "文本",
			modalityImage: "图像",
			modalityAudio: "音频",
			modalityVideo: "视频",
			modalityPdf: "PDF",
			modalityUnknown: "未声明",
			modalityUpstreamHint: "上游支持此模态，本插件目前仅转发文本与图像附件。",
			priceLabel: "价格（每 100 万 Token）",
			priceInput: "输入",
			priceOutput: "输出",
			priceCacheRead: "缓存读取",
			priceCacheWrite: "缓存写入",
			priceTier: "上下文超过 {context}：{rates}",
			priceFree: "免费",
			priceMultiplier: "部分时段按倍率计价，上表为基础价。",
			priceUnpublished: "网关未公布该模型的价格。",
			modelMultiplierFreeBadge: "免费",
			modelMultiplierFreeTitle: "OpenCode Go 免费模型（不消耗额度）。",
			modelMultiplierTooltip: "额度消耗倍率 {rate}（越低越省 Go 额度）",
			modelMultiplierBasisNote: "Go 月额度 {allowance} · 按典型单轮（1K 输入 + 44K 缓存读取 + 450 输出）估算（1.00× ≈ 满月 5 万轮）",
			modelMultiplierPeakActiveNote: "当前高峰时段（{factor}×）：平时 {offPeak} · 高峰 {peak}",
			modelMultiplierPeakScheduleNote: "平时 {offPeak} · 高峰 {peak}（高峰时段 {factor}×）",
			modelMultiplierDateChangeNote: "自 {date} 起 {factor}×（{rate}）",
			modelMultiplierTierNote: "超过 {context} tokens 触发高上下文阶梯价",
			visibilityHint: "模型显示开关即时生效。",
			modelVisibleLabel: "在会话中显示 {name}",
			configurationMissing: "配置缺失",
			configurationMissingHint: "网关暂缺此模型的可用配置，上游补齐后刷新列表即可开启。",
			pickerFailed: "模型显示设置未更新，请重试。",
			deprecatedBadge: "已弃用",
			deprecatedHint: "上游已标记弃用，当前仍可使用。",
			newHint: "依据 /models 发布日期，近七个 UTC 日历日内发布。",
			newBadge: "新",
			releaseSource: "发布日期：{date} · /models",
			modelDetails: "模型配置",
			filterLabel: "筛选模型",
			filterAll: "全部",
			filterEnabled: "已开",
			filterDisabled: "已关",
			filterNew: "近 7 天",
			filterDeprecated: "已弃用",
			filterCustomized: "已自定义",
			filterCustomizedHint: "包含保存过自定义有效上下文或默认思考强度的模型。",
			modelsFilterSortBtn: "排序/筛选",
			modelsFilterSortLabel: "更多筛选与排序",
			modelsMoreFiltersHeading: "更多筛选",
			modelsResetFilterSort: "重置筛选与排序",
			modelSortLabel: "排序方式",
			modelSortDefault: "默认排序",
			modelSortMultiplier: "额度消耗倍率（低→高）",
			modelSortContext: "上下文窗口（高→低）",
			modelSortRelease: "最新发布",
			modelSortShort_multiplier: "按倍率",
			modelSortShort_context: "按上下文",
			modelSortShort_release: "最新发布",
			limitsNoMatches: "没有匹配“{query}”的模型。请尝试其他名称或 ID。",
			limitsNoFilterMatches: "当前筛选条件下没有模型。",
			modelBudgetTitle: "自定义模型预算",
			modelDetailsTabsLabel: "模型详情视图",
			modelTabOverview: "概览",
			modelTabOverviewLabel: "模型概览",
			modelTabBudget: "自定义预算",
			modelTabBudgetLabel: "自定义模型预算",
			modelBudgetUnsaved: "未保存",
			modelStatusEnabled: "已开启",
			modelStatusDisabled: "已关闭",
			modelCapabilitiesSection: "模型能力",
			modelPricingSection: "计费参考",
			modelCatalogSpecs: "目录规格",
			modelCurrentBudget: "上下文预算",
			modelBudgetSummaryDefault: "当前使用目录上下文窗口。",
			modelBudgetSummarySaved: "已为该模型保存自定义有效上下文窗口。",
			modelBudgetSummaryDirty: "预算表单有未保存修改，保存后才会生效。",
			modelBudgetAdjust: "调整预算",
			modelBudgetContinue: "继续编辑",
			modelBudgetContextLabel: "有效上下文",
			modelBudgetCatalogLimit: "目录上限",
			modelBudgetContextHelpAria: "有效上下文说明",
			modelBudgetContextHint: "仅控制 DSH 本地上下文计量与自动压缩基准；只能收紧不能超过目录上限，不影响上游模型真实推理能力。支持直接输入 200、200K、0.5M。",
			modelBudgetContextCap: "上限 {value}",
			modelBudgetContextPlaceholder: "默认 {value}",
			modelBudgetContextInvalid: "请输入正数，例如 200、200K 或 0.5M。",
			modelBudgetContextUnitHint: "此处单位为 K（1K = 1,000），若需设为 {tokens} tokens 请输入 {suggested}。",
			modelBudgetContextBelowMin: "不能小于 {value}（{tokens} tokens）。",
			modelBudgetContextAboveCatalog: "不能超过目录上限 {value}。",
			modelBudgetPresetDefault: "默认",
			modelBudgetContextPresetsAria: "有效上下文快捷档位",
			modelBudgetSave: "保存预算",
			modelBudgetCompactionNote: "DSH 会按此有效上下文计算上下文进度并触发内置自动压缩；如需调整压缩比例本身，请直接在 DSH 自动压缩设置中配置。",
			modelBudgetSaved: "已保存。",
			modelBudgetResetDone: "已恢复默认。",
			modelBudgetSaveFailed: "保存失败，请检查后重试。",
			modelBudgetReset: "恢复默认",
			modelBudgetResetAria: "恢复此模型的有效上下文默认值",
			advancedResetAll: "恢复默认参数",
			sidebarEntryLabel: "侧边栏入口",
			sidebarEntrySummary: "在侧边栏显示入口，用于打开完整控制台页面。",
			sidebarEntryFailed: "侧边栏入口开关未更新，请重试。",
			immediateWriteFailed: "修改未生效，请重试。",
			advancedSaveHint: "仅本页设置需点击保存，其他页面修改即时生效。",
			settingsTabsLabel: "设置分区",
			settingsTabOverview: "常规",
			settingsTabModels: "模型",
			settingsTabAppearance: "外观",
			settingsTabAdvanced: "高级",
			usageAppearanceReset: "恢复默认外观",
			appearanceGroupTheme: "主题",
			appearanceGroupComposer: "输入栏",
			appearanceGroupWorkspace: "侧边栏",
			appearanceGroupPicker: "模型选择器",
			appearanceThemeLabel: "界面主题",
			appearanceThemeHint: "应用于全部 OpenCode Go 界面。",
			appearanceImmediateNote: "改动即时生效",
			appearanceTheme_native: "DSH Native（默认）",
			appearanceTheme_classic: "OpenCode Go Classic",
			appearanceThemeTag_native: "跟随宿主 · 无衬线",
			appearanceThemeTag_classic: "暖纸陶土 · 衬线",
			appearanceSandboxTitle: "当前实景预览",
			appearanceSandboxNormal: "常规态",
			appearanceSandboxAlert: "高占用 / 月度告警",
			appearanceSandboxNormalToggle: "常规",
			appearanceSandboxAlertToggle: "月度告急",
			appearanceSandboxAccount: "主账号",
			appearanceSandboxBackupAccount: "备用号",
			appearanceSandboxComposerHint: "向 OpenCode Go 提问…",
			appearanceSandboxMonthlyReadout: "月度 · {percent}%",
			appearanceSidebarForecastPreview: "预计末 {percent}%",
			appearancePillDesc_badge: "圆点与百分比，最简洁",
			appearancePillDesc_concentric: "外环 5h · 内环 周",
			appearancePillDesc_fill: "底色按 5h 填充 · 底部细条按周占比",
			appearancePillDesc_bars: "5h / 周迷你进度条",
			appearancePillDesc_rings: "左环 5h · 右环 周",
			usageDisplayOffNote: "已隐藏，设为自动或常驻后生效。",
			usagePillLegendConcentric: "外环 5h · 内环 周",
			usagePillLegendRings: "左环 5h · 右环 周",
			showSidebarQuotaLabel: "在侧边栏显示额度",
			showSidebarQuotaSummary: "在侧边栏查看账号额度，默认关闭。",
			showSidebarQuotaOffNote: "侧边栏额度已关闭。",
			sidebarQuotaStyleCollapsedHint: "当前已关闭 · 默认布局：{style}",
			sidebarQuotaStyleExpand: "预先选择",
			sidebarQuotaStyleCollapse: "收起预览",
			showComposerUsageLabel: "在输入框下方显示用量",
			showComposerUsageSummary: "在输入框下方显示当前任务的 Token 与估算费用，点击查看明细与今日用量。",
			showComposerUsageHint: "统计本会话及子智能体/团队的 Go 对话与压缩用量；「今日」读取当前账号的官方历史，按 UTC 换日。默认开启，独立于输入栏胶囊。",
			composerUsagePreviewHint: "输入框下方示意（与原生上下文指标并排）",
			sidebarQuotaStyleLabel: "额度窗口布局",
			sidebarQuotaStyleHint: "停靠或浮出时均生效。",
			sidebarQuotaStyle_segmented: "分段看板",
			sidebarQuotaStyle_gauge: "周期仪表",
			sidebarQuotaStyle_compact: "紧凑清单",
			sidebarQuotaStyleTag_segmented: "页签 · 三档同尺度 · 柱状趋势",
			sidebarQuotaStyleTag_gauge: "月度圆环 · 面积趋势 · 底部导航",
			sidebarQuotaStyleTag_compact: "图标切页 · 极简行",
			sidebarQuotaStylePreviewQuota: "额度",
			sidebarQuotaStylePreviewTrend: "趋势",
			sidebarQuotaTabQuota: "额度",
			sidebarQuotaTabTrend: "趋势",
			sidebarQuotaQuickNav: "切换额度与趋势",
			sidebarQuotaMonthlyPlan: "月度计划",
			sidebarQuotaCycleRemaining: "当前周期 · {reset}",
			sidebarQuotaForecastTitle: "预计周期末",
			sidebarQuotaForecastPending: "数据积累中",
			sidebarQuotaForecastPendingHint: "本周期已用 {percent}% · {reset}",
			sidebarQuotaForecastHitOne: "预计 1 天后触顶",
			sidebarQuotaForecastHit: "预计 {days} 天后触顶",
			sidebarQuotaForecastWithin: "日均 {pace}% · 预计周期末 {total}%",
			sidebarQuotaTrendEmpty: "暂无历史用量",
			sidebarQuotaTrendUnavailable: "历史用量不可用",
			sidebarQuotaTrendLoading: "正在读取历史用量…",
			sidebarQuotaTrendRetry: "重试",
			sidebarQuotaTrendToday: "今日",
			sidebarQuotaTrendAverage: "日均",
			sidebarQuotaTrendMetricTokens: "Token",
			sidebarQuotaTrendMetricRequests: "请求",
			sidebarQuotaTrendMetricSpend: "金额",
			sidebarQuotaTrendRange7d: "7 天",
			sidebarQuotaTrendRange30d: "30 天",
			sidebarQuotaTrendUtc: "UTC",
			composerUsageLabel: "本会话",
			composerUsageTitle: "Go 用量",
			composerUsageSessionTab: "本会话",
			composerUsageTodayTab: "今日",
			composerUsageLoading: "正在读取用量…",
			composerUsageUnavailable: "用量不可用",
			composerUsageRetry: "重试",
			composerUsageNoGo: "本会话尚无 Go 用量",
			composerUsageRequests: "请求",
			composerUsageTurns: "分轮",
			composerUsageCacheHit: "缓存命中",
			composerUsageUncachedInput: "未缓存输入",
			composerUsageCacheRead: "缓存读取",
			composerUsageCacheWrite: "缓存写入",
			composerUsageOutput: "输出",
			composerUsageReasoning: "推理",
			composerUsageTotal: "总 Token",
			composerUsageEstimateHint: "按当前价估算",
			composerUsagePartialCost: "部分估算 · 缺少用量或价格",
			composerUsageNoCost: "用量或价格不全，暂无法估算",
			composerUsageOfficialCost: "账号官方用量金额",
			composerUsageSessionStart: "统计起点",
			composerUsageTodayHint: "当前账号今日官方用量，按 UTC 换日。",
			composerUsageNotAdditive: "已覆盖本任务内各会话的 Go 对话与压缩；未包含非 Go 模型、失败尝试及账号分账，与「今日 UTC」口径不同请勿相加。",
			composerUsageOpenDetails: "查看完整明细",
			composerUsageUnconfigured: "未配置账号",
			composerUsageTodayEmpty: "今日暂无用量",
			composerUsageRefresh: "刷新用量",
			composerUsagePerTurn: "分轮消耗",
			composerUsageTurnLabel: "第 {turn} 轮",
			composerUsageSessionSource: "本任务 Go 对话与压缩",
			composerUsageLast7: "近 7 天",
			composerUsageTaskLabel: "任务",
			composerUsageTaskTotal: "任务总计",
			composerUsageSessionCount: "{count} 个会话",
			composerUsagePeakExtra: "含高峰额外 ≈{peak}（平时 ≈{base}）",
			composerUsageMainSession: "主会话",
			composerUsageTeamGroup: "智能体团队",
			composerUsageSubagentsGroup: "子智能体",
			composerUsageOtherSubagentsGroup: "其他子智能体",
			composerUsageTeamMembers: "{count} 人",
			composerUsageBranchCount: "{count} 分支",
			composerUsageShareCost: "费用占比",
			composerUsageShareTokens: "Token 占比",
			composerUsageShareTokensPartial: "部分缺少定价",
			composerUsageMaxDepth: "已达到最大查看深度（{max} 层）",
			composerUsageAlreadyViewing: "已在当前查看路径中",
			composerUsageBranchesExpand: "展开全部（共 {count} 项）",
			composerUsageBranchesCollapse: "收起",
			composerUsageCompaction: "上下文压缩",
			composerUsageCompactionCalls: "{count} 次",
			composerUsageCompactionInclChildren: "含子会话压缩",
			composerUsageDescendantsBadge: "含 {count} 子",
			composerUsageBranchExternal: "外部",
			composerUsageBranchMissing: "不可读",
			composerUsageBranchRunning: "运行中",
			composerUsageTaskPending: "待处理",
			composerUsageTaskInProgress: "进行中",
			composerUsageTaskCompleted: "已完成",
			composerUsageMainDetails: "主会话明细（分轮与 Token 构成）",
			composerUsageBreadcrumbRoot: "主会话",
			composerUsageBack: "返回",
			composerUsageBranchesTruncated: "已按用量展示前 {shown} 个分支（共 {total} 个）；总计已纳入全部统计到的会话。",
			composerUsageGapTitle: "统计缺口提示",
			composerUsageGapUnpricedModel: "模型 {detail} 缺少公开定价（{count} 次调用）",
			composerUsageGapUnpricedModelNoDetail: "另有 {count} 个模型缺少公开定价",
			composerUsageGapMissingUsage: "{count} 次调用未返回 Token 用量",
			composerUsageGapExternalSubagent: "{count} 个外部子智能体无本地日志",
			composerUsageGapSessionUnavailable: "{count} 个子会话日志不可用",
			composerUsageGapSessionCorrupt: "{count} 个子会话日志损坏或格式不支持",
			composerUsageGapTruncated: "任务树超限，{count} 处分支或节点未继续展开",
			showSidebarQuotaHint: "展开为卡片、收起为图标；可浮出、拖动标题栏移动、拖动左右边缘调宽，布局仅保存在本机。每分钟刷新。",
			showModelMultiplierLabel: "在模型选择器显示额度消耗倍率",
			showModelMultiplierSummary: "在模型列表右侧标注预估 Go 额度消耗倍率（越低越省额度）与高峰时段提醒。",
			showModelMultiplierHint: "综合 Token 单价、高峰时段倍率与模型 Go 月额度估算。关闭后可隐藏倍率标签，避免与其他模型标签重叠。",
			usagePillStyleLabel: "输入栏额度样式",
			usagePillStylePreviewHint: "选择输入栏额度胶囊样式。",
			usagePillStyle_badge: "徽章（默认）",
			usagePillStyle_concentric: "同心嵌套双环",
			usagePillStyle_fill: "水位填充胶囊",
			usagePillStyle_bars: "双行微进度条",
			usagePillStyle_rings: "极简双环",
			usagePanelStyleLabel: "额度弹出面板样式",
			usagePanelStyleHint: "弹出面板与悬浮账号小窗样式。",
			usagePanelStyle_precision: "精密仪表",
			usagePanelStyle_tonal: "柔和内嵌卡",
			usagePanelStyle_segmented: "分段刻度",
			usagePanelStyleTag_precision: "细轨内刻度 · 克制单色阶 · 竖条高亮",
			usagePanelStyleTag_tonal: "圆角内嵌卡 · 柔化三窗色 · 双微进度条",
			usagePanelStyleTag_segmented: "20 格分段条 · 细线排版 · 极简高对比",
			accountSwitchPopoverTitle: "切换本会话账号",
			accountSwitchCount: "{count} 个可用",
			usagePillBorderLabel: "显示边框",
			usagePillBorderSummary: "显示外框与底色。",
			usagePillMonthlyBorderLabel: "月额度描边",
			usagePillMonthlyBorderSummary: "控制月额度描边的显示方式。",
			usagePillMonthlyBorderHint: "关：不显示月额度描边；常显：始终沿胶囊外框绘制月额度进度；告急显示：月额度超过 50% 后绘制。颜色随用量由绿变黄、红。",
			usagePillMonthlyBorder_off: "关",
			usagePillMonthlyBorder_always: "常显",
			usagePillMonthlyBorder_alert: "告急显示",
			groupConnection: "连接与诊断",
			groupCacheTimeouts: "缓存与超时",
			groupRetryPolicy: "请求重试",
			usageDisplayLabel: "额度显示",
			usageDisplaySummary: "控制额度胶囊的显示时机。",
			usageDisplayHint: "自动：仅选中 OpenCode Go 模型时显示；常驻：始终显示；关闭：隐藏并停止轮询（每分钟刷新）。",
			usageDisplay_auto: "自动",
			usageDisplay_always: "常驻",
			usageDisplay_off: "关闭",
			baseURLLabel: "Go 网关地址",
			baseURLHint: "官方网关自动匹配协议端点；自定义网关使用填写的请求前缀。",
			proxyURLLabel: "代理地址",
			proxyURLHint: "对话、模型目录与额度查询使用的 HTTP(S) / SOCKS5 代理，留空直连。",
			proxyURLInvalid: "请输入 http://、https:// 或 socks5:// 代理地址，不包含路径、查询参数或片段。",
			refreshMinutesLabel: "目录缓存（分钟）",
			refreshMinutesHint: "模型目录缓存时长；打开设置或点击刷新会立即更新。",
			streamIdleTimeoutMsLabel: "流空闲超时（毫秒）",
			streamIdleTimeoutMsHint: "流式响应两次数据间的最长等待时间，超时则失败。",
			requestPreparationTimeoutMsLabel: "请求准备超时（毫秒）",
			requestPreparationTimeoutMsHint: "路由发现、凭据读取与图片附件准备的超时上限。",
			requestTimeoutMsLabel: "请求总超时（毫秒）",
			requestTimeoutMsHint: "单次请求总耗时上限，含路由发现、图片附件准备与账号回退。",
			retryModeLabel: "重试模式",
			retryModeHint: "标准模式限制临时故障的重试次数，始终模式持续重试。单账号模式下，网关返回额度不足时不重试。",
			retryMode_normal: "标准",
			retryMode_always: "始终",
			retryMaxRetriesLabel: "最大重试次数",
			retryMaxRetriesHint: "标准模式下单次请求的最大重试次数，设为 0 关闭重试。",
			retryMaxDelayMsLabel: "最大重试间隔（毫秒）",
			retryMaxDelayMsHint: "标准模式下，若上游 Retry-After 超过此上限，DSH 将停止重试。上限不能低于初始延迟。",
			retryStreamClosedLabel: "流中断自动重试",
			retryStreamClosedHint: "标准模式下 WebSocket 或流式输出中途断连（STREAM_CLOSED）时自动无感重试；关闭后改为报错暂停并手动继续。",
			retryStreamClosedOn: "开启",
			retryStreamClosedOff: "关闭",
			invalidRetryStreamClosedDetail: "标准模式下至少需要保留一个可重试错误码。",
			overridden: "已自定义",
			tabIssue: "存在异常",
			tabUnsaved: "有未保存的草稿",
			reset: "恢复默认",
			invalidValue: "不是有效值",
			invalidUrlDetail: "请输入不含凭据、查询参数或片段的 http:// 或 https:// 地址。",
			invalidIntRangeDetail: "请输入 {min} 到 {max} 之间的整数。",
			invalidIntMinDetail: "请输入不小于 {min} 的整数。",
			invalidNumberRangeDetail: "请输入 {min} 到 {max} 之间的数值。",
			invalidRetryMaxDelayDetail: "需不小于初始重试延迟（{min} 毫秒）且不超过 {max} 毫秒。",
			advancedDefaultValue: "默认：{value}",
			advancedDefaultEmpty: "默认：留空",
			advancedResetField: "将“{label}”恢复默认值",
			advancedUnitApprox: "≈ {value}",
			advancedUnitSeconds: "{value} 秒",
			advancedUnitMinutes: "{value} 分钟",
			advancedUnitHours: "{value} 小时",
			advancedUnitDays: "{value} 天",
			probeConnection: "测试连接",
			probeTesting: "正在测试…",
			probeHint: "探测草稿中的网关与代理连通性（不发送 API Key）。",
			probeGoLabel: "Go 网关",
			probeOk: "{latency} ms · {count} 个模型",
			probeFailed: "失败：{error}",
			save: "保存",
			discard: "放弃",
			saving: "保存中…",
			savedFailed: "上次保存未按草稿生效；请修正数值或放弃修改。",
			readOnly: "此部署中设置文档为只读。",
			settingsLoading: "正在读取 OpenCode Go 设置…",
			unavailable: "此部署未提供 OpenCode Go 设置。",
			navLabel: "OpenCode Go",
			pageStatusOn: "服务已启用",
			pageStatusOff: "服务已停用",
			pageTitle: "OpenCode Go",
			pageSubtitle: "官方网关控制台",
			pageTabsLabel: "OpenCode Go 页面导航",
			tabOverview: "概览",
			tabUsage: "用量",
			tabAccounts: "账号",
			tabModels: "模型",
			tabAppearance: "外观",
			tabAdvanced: "高级",
			tabAbout: "关于",
			pageLoading: "正在读取 OpenCode Go…",
			pageUnavailable: "此部署未提供 OpenCode Go 页面。",
			pageCrashTitle: "页面渲染失败",
			pageCrashHint: "请从侧边栏重新打开；若持续失败，请查看诊断信息。",
			pageRetry: "重试",
			openFullPage: "打开完整页面",
			pageDataNote: "数据来自 OpenCode Console，每日汇总可能延迟。",
			overviewTodayRequests: "今日请求",
			overviewTodayTokens: "今日 Token",
			overviewCacheHitRate: "缓存命中率",
			overviewTodaySpend: "今日用量金额",
			overviewTokensFoot: "输入 {input} · 输出 {output}",
			overviewCacheFoot: "缓存读 {tokens} tokens",
			overviewSpendFoot: "官方用量金额，不是额外扣费",
			overviewManageAccounts: "管理账号",
			overviewOpenUsage: "打开用量看板",
			overviewProviderStatus: "服务状态",
			overviewWorkspaceTitle: "模型与界面",
			overviewWorkspaceModels: "目录模型",
			overviewWorkspaceModelsCount: "{enabled}/{total} 已开启",
			overviewWorkspaceTheme: "当前主题",
			overviewOpenModels: "配置模型",
			overviewOpenAppearance: "外观设置",
			overviewOnboardTitle: "三步开始使用 OpenCode Go",
			overviewOnboardSub: "添加账号后即可查看实时额度、管理可用模型并追踪工作区用量历史。",
			overviewOnboardStep1: "添加 OpenCode Go API Key。",
			overviewOnboardStep2: "在「模型」页勾选会话中显示的模型，查看上下文窗口和最大输出。",
			overviewOnboardStep3: "在对话输入栏或侧边栏随时监控 5 小时、每周与每月额度消耗。",
			overviewOnboardCta: "添加首个账号",
			overviewNoReport: "所选范围内暂无用量记录。",
			overviewLoading: "正在读取账号与用量数据…",
			analyticsUnavailable: "当前会话无法读取用量历史。",
			accountsPageHint: "Key 由宿主凭据服务安全保存，页面不回读明文。",
			aboutTitle: "关于",
			aboutPackage: "包名",
			aboutHost: "支持的 DSH 版本",
			aboutEntry: "侧边栏入口",
			aboutBuild: "构建",
			aboutDiagnostics: "诊断",
			aboutCopyDiagnostics: "复制诊断摘要",
			aboutCopiedDiagnostics: "已复制",
			aboutCopyFailed: "复制失败",
			aboutExportHint: "仅包含版本、功能开关、账号数量与错误摘要，绝不包含任何 API Key。",
			aboutRepo: "仓库",
			aboutDocs: "文档",
			aboutReleases: "版本发布",
			aboutOk: "可用",
			aboutOff: "不可用",
			aboutNa: "未上报",
			aboutHistory: "Console 历史",
			aboutLastRefresh: "最近刷新",
			aboutEntryValue: "已在侧边栏显示",
			aboutEntryHidden: "已关闭 · 可在设置中开启"
		};
		// src/client/usage/SidebarQuota.tsx
		const noConversation = () => void 0;
		const noSubscription = () => () => {};
		function usePlacementFocusHandoff(focusToken, active, ready, targetRef) {
			const lastToken = (0, react.useRef)(focusToken);
			const deferred = (0, react.useRef)(false);
			(0, react.useLayoutEffect)(() => {
				if (focusToken === lastToken.current && !deferred.current) return;
				if (!active) {
					lastToken.current = focusToken;
					deferred.current = false;
					return;
				}
				if (!ready) {
					lastToken.current = focusToken;
					deferred.current = true;
					return;
				}
				const wasDeferred = deferred.current;
				lastToken.current = focusToken;
				deferred.current = false;
				const target = targetRef.current;
				if (target === null) return;
				if (wasDeferred) {
					if (target.isConnected) target.focus();
					return;
				}
				const timer = setTimeout(() => {
					if (targetRef.current?.isConnected) targetRef.current.focus();
				}, 0);
				return () => {
					clearTimeout(timer);
				};
			}, [
				focusToken,
				active,
				ready,
				targetRef
			]);
		}
		function SidebarQuotaBoard({ settings, usageStore, openUsagePage, sessionId, sessionAccount, describeCredentials, openSettings, placement, variant, surface, ...props }) {
			const config = useSettingsSnapshot(settings);
			const credentialRevision = useUsageRevision(usageStore);
			const readPlacement = (0, react.useCallback)(() => placement?.getSnapshot(), [placement]);
			const subscribePlacement = (0, react.useCallback)((listener) => placement?.subscribe(listener) ?? noSubscription(), [placement]);
			const placementSnapshot = (0, react.useSyncExternalStore)(subscribePlacement, readPlacement, readPlacement);
			const [analyticsOpen, setAnalyticsOpen] = (0, react.useState)(false);
			const [view, setView] = (0, react.useState)();
			const [credentialRetry, setCredentialRetry] = (0, react.useState)(0);
			const [navigationFailed, setNavigationFailed] = (0, react.useState)(false);
			const [settingsPending, setSettingsPending] = (0, react.useState)(false);
			const [localCollapsed, setLocalCollapsed] = (0, react.useState)(false);
			const rootRef = (0, react.useRef)(null);
			const toggleRef = (0, react.useRef)(null);
			const collapseRef = (0, react.useRef)(null);
			const iconRef = (0, react.useRef)(null);
			const appearanceTheme = config.value?.appearanceTheme ?? "native";
			const visible = config.status === "ready" && config.value?.enabled !== false && (config.value?.showSidebarQuota ?? false);
			const overlayFloating = placementSnapshot !== void 0 && isSidebarQuotaFloating(placementSnapshot);
			const viewport = sidebarQuotaViewport();
			const frameTop = surface === "overlay" ? sidebarQuotaTopMargin() : 12;
			const hasFloatingRoom = surface !== "overlay" || fitsFloatingChrome(viewport, frameTop);
			(0, react.useLayoutEffect)(() => {
				if (surface === "overlay" && overlayFloating && !hasFloatingRoom) placement?.setMode("docked");
			}, [
				surface,
				overlayFloating,
				hasFloatingRoom,
				placement
			]);
			const renderable = visible && (surface === "overlay" ? hasFloatingRoom && (placement === void 0 || overlayFloating) : !(placement !== void 0 && overlayFloating));
			const cfg = config.value ?? {};
			const single = accountModeOf(cfg) === "single";
			const defaultRef = previewRefOf(cfg);
			const accounts = single && defaultRef ? visibleAccounts(cfg) : enabledAccounts(cfg);
			const credentialState = useSidebarCredentials(renderable, accounts, credentialRevision, describeCredentials, credentialRetry);
			const configured = credentialState.status === "ready" ? new Set(credentialState.configured) : void 0;
			const displayAccounts = configured === void 0 ? accounts : single && !configured.has(defaultRef) ? [] : accounts.filter((account) => configured.has(account.apiKeyEnv));
			const sessionCallingRef = !single && sessionAccount && accounts.some((account) => account.apiKeyEnv === sessionAccount.ref) ? sessionAccount.ref : defaultRef;
			const callingRef = single || configured === void 0 ? sessionCallingRef : displayAccounts.some((account) => account.apiKeyEnv === sessionCallingRef) ? sessionCallingRef : displayAccounts.some((account) => account.apiKeyEnv === defaultRef) ? defaultRef : displayAccounts[0]?.apiKeyEnv ?? sessionCallingRef;
			const viewContext = JSON.stringify([
				sessionId,
				callingRef,
				config.value?.baseURL,
				config.value?.proxyURL
			]);
			const activeRef = (variant === "sidebar" && view?.context === viewContext ? displayAccounts.find((account) => account.id === view.id) : void 0)?.apiKeyEnv ?? callingRef;
			const viewedAvailable = view !== void 0 && view.context === viewContext && displayAccounts.some((account) => account.id === view.id);
			(0, react.useEffect)(() => {
				if (view !== void 0 && !viewedAvailable) setView(void 0);
			}, [view, viewedAvailable]);
			(0, react.useEffect)(() => {
				setNavigationFailed(false);
			}, [openSettings]);
			const openAnalytics = (0, react.useCallback)((next) => {
				if (next && openUsagePage?.(activeRef) === true) return;
				setAnalyticsOpen(next);
			}, [activeRef, openUsagePage]);
			const collapsed = placement !== void 0 ? placementSnapshot?.collapsed === true : localCollapsed;
			const setCollapsedState = (0, react.useCallback)((next) => {
				if (placement !== void 0) placement.setCollapsed(next);
				else setLocalCollapsed(next);
			}, [placement]);
			const openSettingsPage = (0, react.useCallback)(async () => {
				const fail = () => {
					setNavigationFailed(true);
					if (surface === "overlay" && collapsed) setCollapsedState(false);
				};
				if (openSettings === void 0) {
					fail();
					return;
				}
				setSettingsPending(true);
				try {
					if (await openSettings() === true) setNavigationFailed(false);
					else fail();
				} catch {
					fail();
				} finally {
					setSettingsPending(false);
				}
			}, [
				collapsed,
				openSettings,
				setCollapsedState,
				surface
			]);
			const retryCredentials = (0, react.useCallback)(() => {
				setCredentialRetry((value) => value + 1);
			}, []);
			const focusActive = surface === "overlay" ? overlayFloating : !overlayFloating;
			const focusReady = credentialState.status !== "loading";
			const focusTarget = surface === "docked" && variant === "sidebar-icon" ? iconRef : toggleRef;
			usePlacementFocusHandoff(placementSnapshot?.focusToken ?? 0, focusActive, focusReady, focusTarget);
			const toggleCollapsed = (0, react.useCallback)(() => {
				const restoreFocus = document.activeElement === collapseRef.current;
				setCollapsedState(!collapsed);
				if (restoreFocus) setTimeout(() => {
					if (collapseRef.current?.isConnected) collapseRef.current.focus();
				}, 0);
			}, [collapsed, setCollapsedState]);
			const togglePlacement = () => {
				if (placement === void 0) return;
				if (overlayFloating) {
					placement.setMode("docked");
					return;
				}
				if (!fitsFloatingChrome(sidebarQuotaViewport(), sidebarQuotaTopMargin())) return;
				const rect = rootRef.current?.getBoundingClientRect();
				placement.setMode("floating", rect !== void 0 ? {
					x: rect.left,
					y: rect.top
				} : void 0);
			};
			const canFloat = placement !== void 0 && (surface === "overlay" || placementSnapshot?.overlayReady === true);
			const setupState = !accounts.length && cfg.accounts?.length ? single ? "unselected" : "paused" : credentialState.status === "failed" ? "failed" : single && configured && !displayAccounts.length ? "unconfigured" : credentialState.status === "unconfigured" ? "unconfigured" : "loading";
			const renderBoard = (chrome) => credentialState.status === "ready" && displayAccounts.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarQuotaCard, {
				usageStore,
				readAnalytics: props.readAnalytics,
				analyticsReady: props.analyticsReady,
				quotaStyle: resolveSidebarQuotaStyle(config.value?.sidebarQuotaStyle),
				t: props.t,
				getLocale: props.getLocale,
				readPool: single ? void 0 : props.readPool,
				accounts: displayAccounts,
				activeRef,
				callingRef,
				analyticsOpen,
				onAnalyticsOpenChange: openAnalytics,
				onViewAccount: variant === "sidebar" && displayAccounts.length > 1 ? (account) => {
					setView(account && account.apiKeyEnv !== callingRef ? {
						id: account.id,
						context: viewContext
					} : void 0);
				} : void 0,
				variant,
				appearanceTheme,
				placementChrome: chrome,
				iconRef,
				rootRef
			}, JSON.stringify([
				config.value?.baseURL,
				config.value?.proxyURL,
				credentialRevision,
				displayAccounts.map((a) => [a.id, a.apiKeyEnv])
			])), props.readAnalytics ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AnalyticsDialog, {
				open: analyticsOpen,
				onClose: () => {
					setAnalyticsOpen(false);
				},
				analyticsReady: props.analyticsReady,
				readAnalytics: props.readAnalytics,
				usageStore,
				accounts: displayAccounts,
				activeRef,
				contextKey: JSON.stringify([
					credentialRevision,
					config.value?.baseURL,
					config.value?.proxyURL
				]),
				theme: appearanceTheme,
				t: props.t,
				getLocale: props.getLocale
			}) : null] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarSetup, {
				state: setupState,
				variant,
				t: props.t,
				appearanceTheme,
				openSettings: () => {
					openSettingsPage();
				},
				retry: retryCredentials,
				navigationFailed,
				openPending: settingsPending,
				chrome,
				iconRef,
				rootRef
			});
			if (!renderable) return null;
			if (surface === "docked") return renderBoard(variant === "sidebar" ? {
				floating: false,
				canFloat,
				collapsed: false,
				dragging: false,
				toggle: togglePlacement,
				toggleRef
			} : void 0);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarFloatingFrame, {
				placement,
				placementSnapshot,
				appearanceTheme,
				contentRef: rootRef,
				collapsed,
				onToggleCollapsed: toggleCollapsed,
				t: props.t,
				children: ({ dragging, dragHandlers }) => renderBoard({
					floating: true,
					canFloat,
					collapsed,
					dragging,
					toggle: togglePlacement,
					toggleCollapsed,
					toggleRef,
					collapseRef,
					dragHandlers
				})
			});
		}
		function SidebarQuota({ wide, surface = "docked", activeConversation, ...props }) {
			const active = (0, react.useSyncExternalStore)(activeConversation?.subscribe ?? noSubscription, activeConversation?.getSnapshot ?? noConversation, activeConversation?.getSnapshot ?? noConversation);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HostSchemeProvider, {
				source: props.hostScheme,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarQuotaBoard, {
					...props,
					sessionId: active?.id,
					sessionAccount: active?.account,
					variant: wide ? "sidebar" : "sidebar-icon",
					surface
				})
			});
		}
		function SidebarQuotaOverlay(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarQuota, {
				...props,
				wide: true,
				surface: "overlay"
			});
		}
		// src/client/index.ts
		const NS = "settings.opencode-go";
		const inject = [
			"slots",
			"locale",
			"remote",
			"remote.credentials",
			"theme"
		];
		function apply(ctx) {
			ctx.effect(() => mountPluginStyles(), "llm-opencode-go: plugin styles");
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "llm-opencode-go: copy dictionaries");
			const mounted = ctx.remote.$mount(goRemote);
			ctx.effect(async () => await mounted);
			ctx.inject([
				"configForms",
				"remote.opencodeGoModels",
				"remote.opencodeGoAccounts",
				"remote.opencodeGoUsage"
			], (child) => {
				if (!isDshGoIslandContext()) mountWeb(child, child.configForms.get(PROFILE_ENTRY_ID), mounted);
			});
		}
		function mountWeb(ctx, settings, mounted) {
			const remote = createGoRemotes(ctx, mounted, () => settings.getSnapshot().value);
			const { readers, probeConnection } = remote;
			const controller = new OpencodeGoSectionController(settings, remote);
			ctx.effect(() => () => controller.dispose());
			ctx.effect(() => ctx.remote.$on("credentials/reference-updated", (ref) => {
				forgetQuotaPeriod(ref);
				controller.accounts.refreshCredential(ref);
			}));
			let layout;
			ctx.inject(["layout"], (child) => {
				layout = child.layout;
				child.effect(() => () => {
					layout = void 0;
				});
			});
			const openPage = (tab = "overview", accountRef) => {
				if (!layout || !page.registered()) return false;
				try {
					layout.selectPanel(PAGE_PANEL_ID);
				} catch {
					return false;
				}
				setPageTab(tab, accountRef);
				return true;
			};
			const t = ctx.locale.bind(NS);
			const getLocale = () => ctx.locale.getLocale().active;
			const hostScheme = hostSchemeOf(ctx);
			const face = () => ({
				...controller.inject(),
				hostScheme,
				t,
				getLocale,
				probeConnection
			});
			const page = registerSidebarPage(ctx, () => ({
				...face(),
				readers,
				openPage
			}), () => layout, settings);
			const placement = createSidebarQuotaPlacement();
			const { activeConversation, ConversationUsage } = createConversationUsage(remote.sessions, settings);
			const usageProps = {
				...readers,
				settings,
				getLocale,
				hostScheme,
				openUsagePage: (accountRef) => openPage("usage", accountRef),
				t: (key, params) => t(key, params)
			};
			const sidebarProps = {
				...usageProps,
				activeConversation,
				placement,
				readPool: async () => {
					const result = await remote.readPool();
					if (!result.ok) throw result.error;
					return result.value;
				},
				describeCredentials: async (refs) => {
					const result = await remote.describeCredentials([...refs]);
					if (!result.ok) throw result.error;
					return result.value;
				},
				openSettings: () => openOpencodeGoSettings({ label: t("nav") })
			};
			const pageOpen = {
				subscribe: page.subscribe,
				isAvailable: page.registered,
				open: () => {
					openPage();
				}
			};
			const slots = /* @__PURE__ */ new Set([
				page.dispose,
				installSettingsNavIcon(ctx),
				installSettingsModelsEntry(ctx, () => ({
					open: t("modelsEntryOpen"),
					hint: t("modelsEntryHint"),
					unavailable: t("modelsEntryUnavailable")
				}), () => t("nav"), hostScheme),
				ctx.slots.inject("settings.section", () => ctx.slots.register({
					name: "settings.section",
					id: SETTINGS_SECTION_ID,
					order: 20,
					label: () => t("nav"),
					inject: () => ({
						...face(),
						...page.registered() ? { openPage } : {},
						pageOpen
					})
				}, OpencodeGoSection)),
				ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({
					name: "sidebar.footer.action",
					id: "opencode-go-sidebar-quota",
					order: 1e3,
					inject: () => ({
						...sidebarProps,
						surface: "docked"
					})
				}, SidebarQuota)),
				ctx.slots.inject(SHELL_OVERLAY_SLOT, () => {
					const dispose = ctx.slots.register({
						name: SHELL_OVERLAY_SLOT,
						id: "opencode-go-sidebar-quota-overlay",
						order: 1e3,
						inject: () => sidebarProps
					}, SidebarQuotaOverlay);
					placement.setOverlayReady(true);
					return () => {
						placement.setOverlayReady(false);
						dispose();
					};
				})
			]);
			ctx.inject(["remote.opencodeGoSessionUsage"], (child) => {
				if (isDshGoIslandContext()) return;
				const watchSessionUsage = createUsageWatcher(child, mounted);
				const readSessionUsage = async (sessionId) => {
					const result = await child.remote.opencodeGoSessionUsage.read(sessionId);
					if (!result.ok) throw result.error;
					return result.value;
				};
				const dispose = child.slots.inject("conversation.composer.dock", () => child.slots.register({
					name: "conversation.composer.dock",
					id: "opencode-go-composer-usage",
					order: 1e3,
					inject: (sessionId) => ({
						...sidebarProps,
						sessionId: String(sessionId),
						readSessionUsage,
						watchSessionUsage
					})
				}, ComposerUsage));
				slots.add(dispose);
				child.effect(() => () => {
					slots.delete(dispose);
				});
			});
			ctx.inject(["modelDirectories"], (child) => {
				if (isDshGoIslandContext()) return;
				const dispose = child.slots.inject("conversation.input.right", () => child.slots.register({
					name: "conversation.input.right",
					id: "opencode-go-usage",
					order: 1e3,
					inject: (sessionId) => ({
						...usageProps,
						sessionId: String(sessionId),
						directory: child.modelDirectories.directoryFor(sessionId).store
					})
				}, ConversationUsage));
				slots.add(dispose);
				child.effect(() => () => {
					slots.delete(dispose);
				});
			});
			ctx.effect(() => watchDshGoIsland(() => {
				for (const dispose of slots) dispose();
				slots.clear();
			}));
		}
		function registerSidebarPage(ctx, inject, getLayout, settings) {
			const t = ctx.locale.bind(NS);
			let leave;
			const listeners = /* @__PURE__ */ new Set();
			const notify = () => {
				for (const listener of listeners) listener();
			};
			return {
				registered: () => leave !== void 0,
				subscribe: (listener) => {
					listeners.add(listener);
					return () => {
						listeners.delete(listener);
					};
				},
				dispose: ctx.slots.inject("sidebar.panellist", () => {
					const sync = () => {
						if (settings.getSnapshot().value?.sidebarEntry !== true) {
							leave?.();
							return;
						}
						if (leave) return;
						const main = ctx.slots.register({
							name: "main",
							key: PAGE_PANEL_ID,
							locale: NS,
							inject
						}, GoPage);
						const row = ctx.slots.register({
							name: "sidebar.panellist",
							id: PAGE_PANEL_ID,
							order: 2,
							label: () => t("navLabel"),
							locale: NS
						}, GoRowIcon);
						leave = () => {
							leave = void 0;
							try {
								const layout = getLayout();
								if (layout?.panelInfo.getSnapshot().activePanelId === "opencode-go") layout.selectPanel(null);
							} catch {}
							row();
							main();
							notify();
						};
						notify();
					};
					sync();
					const stop = settings.subscribe(sync);
					return () => {
						stop();
						leave?.();
					};
				})
			};
		}
		exports.OPENCODE_GO_NS = OPENCODE_GO_NS;
		exports.PAGE_PANEL_ID = PAGE_PANEL_ID;
		exports.PAGE_SIDEBAR_ORDER = PAGE_SIDEBAR_ORDER;
		exports.apply = apply;
		exports.inject = inject;
		exports.setPageTab = setPageTab;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map