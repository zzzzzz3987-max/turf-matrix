import { assessPedigreeCompleteness } from "./blood-features.mjs";

const clamp = (value, min = 0, max = 100) => Math.max(min, Math.min(max, Math.round(value)));

const overseasComparison = (horse, trainingCount) => {
  if (String(horse.currentRace?.stableSide ?? horse.stableSide ?? "").trim() !== "海外") return null;
  const runs = horse.pastRuns ?? [];
  const closingCount = runs.filter(run => Number.isFinite(run.last3F) && run.last3F > 0 && run.last3F < 45).length;
  const passingCount = runs.filter(run => run.passingOrder?.some(position => Number.isInteger(position) && position > 0)).length;
  const reasons = [
    "国・競馬場ごとのレース水準差は専用補正していません。国内馬との指数比較は参考評価です。",
    ...(!trainingCount ? ["調教時計がなく、時計による仕上がり評価は保留です。"] : []),
    ...(runs.length && (closingCount < runs.length || passingCount < runs.length)
      ? ["過去走の上がり・通過順が一部または全部欠けているため、末脚や展開の評価は限定的です。"] : []),
  ];
  return { status: "limited", confidenceCap: "mid", reasons };
};

const assessDataQuality = (horse) => {
  const pastRuns = horse.pastRuns?.length ?? 0;
  const hasPedigree = Boolean(horse.pedigree);
  const pedigreeCompleteness = assessPedigreeCompleteness(horse);
  const trainingCount = (horse.training?.slope?.length ?? 0) + (horse.training?.wood?.length ?? 0);
  const hasOdds = Boolean(horse.odds?.winOdds && horse.odds?.popularity);
  const hasCurrentRace = Boolean(horse.currentRace?.horseName || horse.horseName || horse.name);

  const score = clamp(
    (hasCurrentRace ? 20 : 0) +
      Math.min(30, pastRuns * 3) +
      (hasPedigree ? 18 : 0) +
      Math.min(18, trainingCount * 6) +
      (hasOdds ? 14 : 0)
  );

  const comparison = overseasComparison(horse, trainingCount);
  const coverageStatus = score >= 82 ? "high" : score >= 62 ? "medium" : score >= 42 ? "limited" : "low";
  const status = comparison && coverageStatus === "high" ? "medium" : coverageStatus;
  const reasons = [
    hasCurrentRace ? "今回出走情報を取得済み" : "今回出走情報が不足",
    pastRuns ? `過去走${pastRuns}件` : "過去走未取得",
    hasPedigree ? pedigreeCompleteness.label : "血統情報が不足",
    trainingCount ? `調教時計${trainingCount}本` : "調教時計未取得",
    hasOdds ? "オッズ取得済み" : "オッズ未取得",
  ];

  return {
    score,
    status,
    ...(comparison ? { comparison } : {}),
    reasons,
    summary: `データ充足度${score}/100。${reasons.join(" / ")}。${comparison ? comparison.reasons.join("") : ""}`,
  };
};

export { assessDataQuality };
