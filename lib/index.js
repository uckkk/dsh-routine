import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "护肤步骤流程";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "routine",
    description: "护肤步骤流程：按参数返回面部护肤方案。",
    parameters: {"time":{"type":"string","description":"时段（早晨/晚间/精简版/进阶版/油皮版/干皮版），默认晚间"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const time = a.time || "晚间";
  const rows = {
    "早晨": { steps: ["清水/温和洁面", "爽肤水（轻拍）", "精华（VC/抗氧化）", "保湿乳/霜", "防晒霜（必做）"], order: "从轻薄到厚重", tip: "晨间核心：保湿+防晒，防晒不可省" },
    "晚间": { steps: ["卸妆（化浓妆时）", "洁面（氨基酸）", "爽肤水", "精华（视黄醇/烟酰胺）", "面霜（锁水）"], order: "先清洁后滋养", tip: "晚间是修复黄金期，精华选功能性成分" },
    "精简版": { steps: ["洁面", "保湿乳", "防晒（白天）"], order: "三步护肤", tip: "敏感肌/新手从精简开始，勿叠加过多" },
    "进阶版": { steps: ["洁面", "爽肤水", "眼霜", "精华", "乳液/面霜", "周护理（面膜/去角质）"], order: "眼霜在精华前", tip: "进阶需建立耐受，一次只加一个新成分" },
    "油皮版": { steps: ["控油洁面", "清爽爽肤水", "无油保湿", "防晒"], order: "选清爽质地", tip: "油皮别过度清洁，会越洗越油" },
    "干皮版": { steps: ["温和洁面", "滋润爽肤水", "保湿精华", "滋润面霜"], order: "强调封闭锁水", tip: "干皮用油性面霜+补水面膜" },
  };
  const r = rows[time] || rows["晚间"];
  return { output: { time, steps: r.steps, order: r.order, tip: r.tip, note: "护肤通用顺序：清洁→水→精华→乳→霜→防晒；新产品间隔2周加一个，防过敏无法溯源。" } };
})(args),
  }));
}

export { apply, inject, name };
