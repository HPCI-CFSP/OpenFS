(function () {
  "use strict";

  const data = window.OPENFS_PUBLIC_DATA;
  if (!data) {
    document.body.textContent = "OpenFS public data is unavailable.";
    return;
  }

  const copy = {
    ja: {
      scopeTitle: "調査項目", relatedTopics: "関連する調査項目", movedTopic: "再編前の調査項目", movedTopicNote: "この項目は統合・移管されました。現在の調査範囲は以下の項目・成果物から確認できます。", relatedOutput: "関連する公開ページ", evidenceSections: "収集済みの関連情報", sharedEvidence: "同一の記述・根拠を参照", researchUnit: "調査", researchDetails: "詳しい調査結果", topicOverview: "調査結果の概要", unitRoadmaps: "対応するロードマップ", stageCurrentBadge: "調査時点の公開情報", stageNearTermBadge: "導入初期・近い将来", stageResearchBadge: "中長期の研究開発候補", stageContestedBadge: "見解不一致・未確定",
      languageControl: "表示言語", publicStatus: "公開状態", inPageNavigation: "ページ内ナビゲーション", openfsSummary: "OpenFSの集計", tagline: "公開調査カタログとシステム整備計画案", publicOnly: "公開情報のみ", siteUpdated: "サイト更新日時", catalogAsOf: "カタログ基準日", researchAsOf: "調査基準日", asOf: "情報確認日", licenseLabel: "ライセンス",
      navOverview: "概要", navCatalog: "調査カタログ", navOperational: "ソフトウェア利用調査", navSearch: "検索", navRoadmaps: "ロードマップ", navScenarios: "システム整備計画案", navReports: "報告書", navGlossary: "専門用語",
      aboutKicker: "OpenFSについて",
      aboutLead: "OpenFSは、将来の計算・データ基盤の整備計画を検討するため、計算機アーキテクチャ、メモリ、ネットワーク、システムソフトウェア、アプリケーションなどの公開情報を継続的に調査・比較する基盤です。根拠をたどれる技術動向、ロードマップ、システム整備計画案を公開し、未確認事項、各情報の更新日と確認状況、合意判定の状況も明示します。",
      overviewKicker: "現在の公開状況", overviewTitle: "継続調査の進捗状況",
      overviewLead: "公開情報から作成した調査サマリーは検証状況とともに表示します。構成算定は根拠が確認できる範囲だけを提示し、不足情報を明示します。",
      topicsMetric: "調査項目", topicsMetricNote: "調査カタログに登録済み", roadmapMetric: "公開ロードマップ", roadmapMetricNote: "専用ページで公開中", scenarioMetric: "公開計画案", scenarioMetricNote: "人による公開承認済み",
      plannerMetric: "構成算定", plannerMetricNote: "暫定Candidate", revision: "改訂", officialSources: "登録済みの公開資料",
      openGaps: "未確認事項", none: "なし", catalogKicker: "調査項目一覧", catalogTitle: "調査カタログ",
      catalogLead: "各調査項目では、調査基準日現在の最新状況、近い将来の方向性、中長期の研究開発候補、見解が分かれている論点を区別して示します。システム整備との関係、公開根拠、未確認事項、調査履歴、関連ロードマップも確認できます。",
      domainFilter: "分類で絞り込む", all: "すべて", domainArchitecture: "アーキテクチャ", domainSystemSoftware: "システムソフトウェア", domainApplications: "アプリケーション", domainCrossCutting: "分野横断", search: "検索", searchPlaceholder: "表示コード、正規ID、名称または分類",
      tableId: "ID", tableTopic: "調査項目", tableDomain: "分類", tableVerification: "検証状況", tableUpdated: "内容更新", tableGaps: "未確認事項",
      noTopics: "条件に一致する調査項目はありません。", technologyKicker: "継続調査対象", technologyTitle: "技術動向", technologyLead: "HPCI整備計画に関係する技術分野を継続的に調査します。", area: "領域",
      roadmapKicker: "技術・ソフトウェア・応用の見通し", roadmapTitle: "ロードマップ", roadmapLead: "分類別のロードマップを一覧から選び、年表、根拠、HPCIシステム整備への示唆を専用ページで確認できます。", roadmapColumn: "ロードマップ", domainColumn: "分類", horizonColumn: "対象期間", updatedColumn: "更新日時", noRoadmaps: "公開中のロードマップはまだありません。", openRoadmapLibrary: "ロードマップ一覧を開く",
      scenarioKicker: "計画の選択肢", scenarioTitle: "システム整備計画案",
      scenarioLead: "予算と受入時期から、CPU・GPU複合計算基盤の候補を公開根拠の範囲で算定します。",
      noScenarioTitle: "公開済みの計画案はまだありません",
      noScenarioText: "根拠と評価を確認し、人による公開承認を受けた計画案をここに表示します。",
      openScenarioComparison: "計画案を比較する", openPlanningPage: "構成算定の説明を開く",
      plannerCandidateKicker: "暫定構成算定", plannerCandidateTitle: "CPU・GPU複合計算基盤 構成算定", plannerCandidateLead: "公開提示価格と計画用仮定から概算する参照構成と、公式ロードマップ上の先行候補を分けて検討します。", openPlannerCandidate: "構成算定を開く",
      reportKicker: "報告書", reportTitle: "報告書・公開データ", reportLead: "公開版にはバージョン、情報確認日、根拠への参照、旧版との関係を記録します。",
      noReportTitle: "公開済み報告書はまだありません",
      noReportText: "昇格ワークフローで受理され、人による公開承認を受けた報告書やデータをここに自動表示します。",
      footerDescription: "HPCI-CFSP 公開調査ビュー", statusNotStarted: "未着手", statusPartial: "一部完了",
      statusReviewed: "レビュー済み", statusRetired: "廃止", verificationPending: "独立検証待ち", verificationAccepted: "合意判定で受理済み", evidenceCollected: "根拠あり・検証待ち", notYetReviewed: "未検証", noPublicUpdate: "公開結果なし",
      findingAvailable: "公開知見", decisionAvailable: "技術整理", summaryPending: "公開知見を準備中", closeDialog: "詳細を閉じる",
      topicDetailMeta: "調査項目の詳細", canonicalTopicId: "正規Topic ID", relatedRoadmaps: "関連ロードマップ", roadmapPlanned: "（作成予定）", noSummaryTitle: "公開知見はまだありません",
      noSummaryText: "この調査項目に対応する調査結果は、まだ公開されていません。今後の調査で公開可能な結果が得られた時点で更新します。",
      topicResultsKicker: "調査項目別の結果", topicResultsLead: "この調査項目に直接対応する公開知見を、{runCount}回の調査実行から{findingCount}件表示しています。",
      sourceSurvey: "情報源の調査記録", findings: "調査で得られた知見", sources: "根拠資料", sourceCaveat: "この調査実行の検証状況",
      sourceRun: "調査実行ID", generatedAt: "生成日時", researchStatus: "調査状況", coverageStatus: "調査範囲", consensusStatus: "合意判定状況",
      consensusProof: "この情報は、{modelCount}種類のAIモデル、{groupCount}つの独立グループ、{harnessCount}種類のAIハーネス構成による合意判定を通過しています。",
      consensusReceipt: "合意判定の記録", decision: "判定ID", decidedAt: "判定日時", policy: "適用方針",
      participants: "参加したモデルとエージェント", harnesses: "AIハーネス", agentRole: "役割", independenceGroup: "独立性グループ",
      promptProfile: "プロンプト設定", contribution: "検証上の担当", assessment: "評価ID", commit: "コミット", run: "実行ID",
      independentAIReviews: "独立AI検証: {count}件", verificationDetails: "AIによる作成・検証の来歴", verificationDetailsLead: "件数は、現在の公開結果に結び付いた独立検証グループを重複なく数えたものです。調査を作成・更新したAIは独立検証数に含めません。", researchContributors: "調査を作成・更新したAI", independentReviewers: "独立検証を行ったAI", noResearchProvenance: "現在の調査範囲に対応するAI実行記録はありません。", noIndependentReviews: "現在の公開結果に結び付いた独立AI検証はありません。", modelLabel: "モデル", modelIdLabel: "モデルID", modelDeveloper: "モデル開発・提供組織", providerLabel: "サービス提供元", runtimeRevision: "実行モデルのリビジョン", reasoningEffort: "推論設定", researchUpdate: "調査更新", researchUnitsLabel: "対象調査", executionMode: "実行形態", agentCount: "エージェント数", modelCount: "モデル数", retrievalCapability: "情報取得機能", securityProfile: "セキュリティ設定", harnessRecord: "AIハーネス", notRecorded: "記録なし", verificationIncompleteNote: "独立検証が2件以上でも、現在の調査範囲に対する合意判定が未完了の場合は受理済みとして表示しません。", receiptRecords: "Consensus Receipt", coverageGapButtonLabel: "{count}件の未確認事項を表示",
      provisional: "暫定", accepted: "受理済み", coverageMet: "設定した調査範囲を確認済み", profileIncomplete: "一次情報の継続確認が必要", consensusIncomplete: "合意判定未完了",
      memoryRoadmapKicker: "メモリ技術調査", roadmapFilter: "技術群フィルタ", memoryProducts: "メモリ製品", integration3d: "3D実装", systemEnablers: "システム技術",
      technologyColumn: "技術", vendorColumn: "ベンダー／対象", undatedColumn: "時期未公表", roadmapTableNote: "項目を選択すると根拠と詳細を表示します。空欄は開発停止ではなく、確認できる公開日程がないことを示します。",
      technologyNotesKicker: "技術別ノート", technologyNotesTitle: "最新状況とHPCIシステム整備への示唆", currentState: "最新状況（調査基準日現在）", hpciImplications: "HPCIシステム整備への示唆", roadmapCaveat: "公開時の注意事項",
      commercial: "製品・量産", sample: "サンプル", standard: "標準", target: "公表目標", concept: "構想・研究", undated: "時期未公表", timingBasis: "時期の根拠", milestoneDetail: "マイルストーン詳細", publicSources: "公開根拠資料", sourcePublicationDate: "公開日", sourceUpdateDate: "更新日", sourcePublicationOrUpdateDate: "発信日（公開・更新の区別未確認）", sourceEventDate: "内容上の事象日", sourceDateNotStated: "発信日（資料に記載なし）", sourceDateNotVerified: "発信日（未確認）", sourceVerifiedOn: "OpenFS確認日",
      observed: "確認済み", standardRelease: "標準公開", vendorTarget: "ベンダー目標", noPublicDate: "時期未公表", officialScanIncomplete: "一次情報の継続確認が必要",
      provisionalNotice: "公開情報に基づく暫定整理です。独立したAIモデルによる合意判定（Consensus Gate）は完了していません。", currentStage: "最新状況（調査基準日現在）", nearTermStage: "近い将来の方向性", researchStage: "中長期の研究開発候補", contestedStage: "見解が分かれている論点・未確定事項", maturity: "成熟度", timing: "時期", confidence: "確度", hpciRelevance: "HPCIシステム整備との関係", adoptionConditions: "採用判断で確認する条件", actorsLabel: "関係主体", actorRoles: "役割", sourceEvidence: "公開根拠", decisionDimensions: "整備判断の評価軸", relatedTables: "関連する比較表", catalogComparisons: "関連技術の比較", catalogComparisonsLead: "調査結果に現れる競合・補完技術を、共通の判断軸で比較します。", decisionUse: "整備判断での使い方", comparisonCaveat: "注意事項", comparisonRoadmaps: "比較対象のロードマップ", platformMatrix: "主要CPU・GPUのソフトウェア対応表", numericalMatrix: "数値計算アルゴリズム・精度対応表", capabilitySoftware: "機能／ソフトウェア", supportLevel: "対応状況", optimizationLevel: "最適化状況", versionLicense: "版・ライセンス", methodSoftware: "アルゴリズム／ソフトウェア", targetPlatforms: "対象プラットフォーム", inputPrecision: "入力精度", computePrecision: "演算精度", accumulationPrecision: "累積精度", outputPrecision: "出力精度", mixedPrecision: "混合精度", precisionEmulation: "精度エミュレーション", distributedSupport: "分散実行", coverageGaps: "未確認事項", nextAction: "次の調査", researchHistory: "調査履歴・個別知見", researchHistoryLead: "調査実行ごとの来歴と抽出知見を確認できます。", high: "高", medium: "中", low: "低", deployed: "運用中", standardized: "標準化済み", sampling: "サンプル提供中", announced: "発表済み", prototype: "試作", research: "研究", uncertain: "不確定", production: "製品対応", partial: "部分対応", experimental: "実験的", community: "コミュニティ対応", notVerified: "未確認", vendorTuned: "ベンダー最適化", architectureTuned: "アーキテクチャ最適化", portable: "移植可能", generic: "汎用", researchArtifact: "研究成果", native: "ネイティブ対応", libraryDependent: "ライブラリ依存", singleNode: "単一ノード"
    },
    en: {
      scopeTitle: "Research topics", relatedTopics: "Related research topics", movedTopic: "Previous catalog entry", movedTopicNote: "This entry has been merged or transferred. Its current scope is available through the following topics or outputs.", relatedOutput: "Related public page", evidenceSections: "Related evidence collected", sharedEvidence: "Refer to the same statement and evidence", researchUnit: "Study", researchDetails: "Detailed findings", topicOverview: "Research summary", unitRoadmaps: "Related roadmaps", stageCurrentBadge: "Public information at research date", stageNearTermBadge: "Early adoption or near-term direction", stageResearchBadge: "Mid- to long-term R&D candidate", stageContestedBadge: "Contested or unresolved",
      languageControl: "Display language", publicStatus: "Publication status", inPageNavigation: "Page navigation", openfsSummary: "OpenFS summary", tagline: "Public research catalog and system planning options", publicOnly: "Public information only", siteUpdated: "Site updated", catalogAsOf: "Catalog as of", researchAsOf: "Research as of", asOf: "As of", licenseLabel: "License",
      navOverview: "Overview", navCatalog: "Research catalog", navOperational: "Software usage survey", navSearch: "Search", navRoadmaps: "Roadmaps", navScenarios: "System planning options", navReports: "Reports", navGlossary: "Glossary",
      aboutKicker: "ABOUT OPENFS",
      aboutLead: "OpenFS is a public research platform for planning future computing and data infrastructure. It continuously surveys public evidence on computer architecture, memory, networks, system software, and applications. It publishes traceable technology assessments, roadmaps, and system planning options while clearly identifying unresolved questions, the date and verification status of each item, and its Consensus status.",
      overviewKicker: "CURRENT PUBLIC STATE", overviewTitle: "Continuous research status",
      overviewLead: "Research summaries derived from public information are shown with their validation status. Configuration planning presents only what the evidence supports and keeps missing inputs explicit.",
      topicsMetric: "Research topics", topicsMetricNote: "Registered in the research catalog", roadmapMetric: "Published roadmaps", roadmapMetricNote: "Available on dedicated pages", scenarioMetric: "Published planning options", scenarioMetricNote: "Human-approved for publication",
      plannerMetric: "Configuration planner", plannerMetricNote: "Provisional Candidate", revision: "revision", officialSources: "registered public sources",
      openGaps: "Open gaps", none: "none", catalogKicker: "RESEARCH INVENTORY", catalogTitle: "Research catalog",
      catalogLead: "Each research topic distinguishes the latest status confirmed as of the research date, near-term direction, mid- to long-term R&D candidates, and unresolved questions. It also presents relevance to system planning, public evidence, coverage gaps, research history, and related roadmaps.",
      domainFilter: "Category filter", all: "All", domainArchitecture: "Architecture", domainSystemSoftware: "System software", domainApplications: "Applications", domainCrossCutting: "Cross-cutting", search: "Search", searchPlaceholder: "Display code, canonical ID, title, or category",
      tableId: "ID", tableTopic: "Research topic", tableDomain: "Category", tableVerification: "Verification", tableUpdated: "Content updated", tableGaps: "Gaps",
      noTopics: "No topics match the current filters.", technologyKicker: "CONTINUOUS RESEARCH SCOPE", technologyTitle: "Technology landscape", technologyLead: "OpenFS continuously surveys technology areas relevant to HPCI infrastructure planning.", area: "AREA",
      roadmapKicker: "HARDWARE, SOFTWARE, AND APPLICATION OUTLOOKS", roadmapTitle: "Roadmaps", roadmapLead: "Choose a roadmap by category and open its dedicated timeline, supporting evidence, and implications for HPCI planning.", roadmapColumn: "Roadmap", domainColumn: "Category", horizonColumn: "Horizon", updatedColumn: "Updated", noRoadmaps: "No roadmaps have been published.", openRoadmapLibrary: "Open the roadmap library", scenarioKicker: "PLANNING OPTIONS",
      scenarioTitle: "System planning options",
      scenarioLead: "Estimate CPU-GPU accelerated infrastructure candidates from the budget and acceptance date, within the limits of public evidence.",
      noScenarioTitle: "No planning options have been published",
      noScenarioText: "Evidence-backed, evaluated, and human-approved planning options will appear here.",
      openScenarioComparison: "Compare planning options", openPlanningPage: "Open the configuration-planning overview",
      plannerCandidateKicker: "PROVISIONAL CONFIGURATION PLANNING", plannerCandidateTitle: "CPU-GPU Accelerated Computing Infrastructure Planner", plannerCandidateLead: "Compare reference configurations estimated from public asking prices and explicit planning assumptions with forward-looking candidates on official roadmaps.", openPlannerCandidate: "Open the configuration planner",
      reportKicker: "REPORTS", reportTitle: "Reports and exports",
      reportLead: "Each published report records its version, as-of date, evidence provenance, and relationship to earlier versions.",
      noReportTitle: "No reports have been published",
      noReportText: "Exports appear here after acceptance by the promotion workflow and explicit human publication approval.",
      footerDescription: "HPCI-CFSP public research view", statusNotStarted: "not started", statusPartial: "partial",
      statusReviewed: "reviewed", statusRetired: "retired", verificationPending: "independent review pending", verificationAccepted: "accepted through the Consensus Gate", evidenceCollected: "evidence available; review pending", notYetReviewed: "not reviewed", noPublicUpdate: "no public result",
      findingAvailable: "public findings", decisionAvailable: "technology synthesis", summaryPending: "public findings in preparation", closeDialog: "Close details",
      topicDetailMeta: "Topic details", canonicalTopicId: "Canonical Topic ID", relatedRoadmaps: "Related roadmaps", roadmapPlanned: "(planned)", noSummaryTitle: "No public findings yet",
      noSummaryText: "No research result linked to this topic has been published yet. This page will be updated when a later research cycle produces a publishable result.",
      topicResultsKicker: "TOPIC-SPECIFIC RESULTS", topicResultsLead: "Showing {findingCount} public findings directly linked to this research topic from {runCount} research runs.",
      sourceSurvey: "SOURCE REVIEW", findings: "Research findings", sources: "Supporting sources", sourceCaveat: "Validation status for this research run",
      sourceRun: "Research run", generatedAt: "Generated", researchStatus: "Research status", coverageStatus: "Coverage", consensusStatus: "Consensus",
      consensusProof: "This information passed the Consensus Gate based on reviews from {modelCount} AI models in {groupCount} independent groups and {harnessCount} AI harness configurations.",
      consensusReceipt: "Consensus record", decision: "Decision", decidedAt: "Decided", policy: "Policy",
      participants: "Participating models and agents", harnesses: "AI harnesses", agentRole: "Role", independenceGroup: "Independence group",
      promptProfile: "Prompt profile", contribution: "Consensus contribution", assessment: "Assessment", commit: "Commit", run: "Run",
      independentAIReviews: "Independent AI reviews: {count}", verificationDetails: "AI authorship and review provenance", verificationDetailsLead: "The count is the number of unique independent review groups linked to the current public result. AI systems that authored or updated the research are not counted as independent reviewers.", researchContributors: "AI systems that authored or updated the research", independentReviewers: "AI systems that performed independent review", noResearchProvenance: "No AI execution record is linked to the current research scope.", noIndependentReviews: "No independent AI review is linked to the current public result.", modelLabel: "Model", modelIdLabel: "Model ID", modelDeveloper: "Model developer or provider", providerLabel: "Service provider", runtimeRevision: "Runtime model revision", reasoningEffort: "Reasoning setting", researchUpdate: "Research update", researchUnitsLabel: "Research units", executionMode: "Execution mode", agentCount: "Agent count", modelCount: "Model count", retrievalCapability: "Retrieval capability", securityProfile: "Security profile", harnessRecord: "AI harness", notRecorded: "not recorded", verificationIncompleteNote: "Even with two or more independent reviews, OpenFS does not show the scope as accepted while its Consensus decision remains incomplete.", receiptRecords: "Consensus Receipts", coverageGapButtonLabel: "Show {count} coverage gaps",
      provisional: "provisional", accepted: "accepted", coverageMet: "declared research scope covered", profileIncomplete: "primary-source review incomplete", consensusIncomplete: "Consensus review incomplete",
      memoryRoadmapKicker: "MEMORY TECHNOLOGY RESEARCH", roadmapFilter: "Technology group filter", memoryProducts: "Memory products", integration3d: "3D integration", systemEnablers: "System enablers",
      technologyColumn: "Technology", vendorColumn: "Vendor / scope", undatedColumn: "Timing not public", roadmapTableNote: "Select a milestone to view its details and sources. Blank cells indicate that no dated public milestone was confirmed, not that development has stopped.",
      technologyNotesKicker: "TECHNOLOGY NOTES", technologyNotesTitle: "Status as of the research date and implications for HPCI", currentState: "Status as of the research date", hpciImplications: "Implications for HPCI", roadmapCaveat: "Publication caveat",
      commercial: "product / volume", sample: "sample", standard: "standard", target: "published target", concept: "concept / research", undated: "timing not public", timingBasis: "Timing basis", milestoneDetail: "Milestone detail", publicSources: "Public supporting sources", sourcePublicationDate: "Published", sourceUpdateDate: "Updated", sourcePublicationOrUpdateDate: "Source date (publication/update not distinguished)", sourceEventDate: "Event described", sourceDateNotStated: "Source date: not stated", sourceDateNotVerified: "Source date: not verified", sourceVerifiedOn: "OpenFS verified",
      observed: "observed", standardRelease: "standard release", vendorTarget: "vendor target", noPublicDate: "no public date", officialScanIncomplete: "continued primary-source review required",
      provisionalNotice: "This is a provisional synthesis of public information. Consensus review by independent models is incomplete.", currentStage: "Latest status confirmed as of the research date", nearTermStage: "Near-term direction", researchStage: "Mid- to long-term R&D candidates", contestedStage: "Competing or unresolved paths", maturity: "Maturity", timing: "Timing", confidence: "Confidence", hpciRelevance: "Relevance to HPCI planning", adoptionConditions: "Conditions to verify before adoption", actorsLabel: "Actors", actorRoles: "Roles", sourceEvidence: "Public evidence", decisionDimensions: "Planning evaluation dimensions", relatedTables: "Related comparison tables", catalogComparisons: "Related technology comparisons", catalogComparisonsLead: "Compare competing and complementary technologies in the findings using common planning criteria.", decisionUse: "Use in planning decisions", comparisonCaveat: "Caveat", comparisonRoadmaps: "Roadmaps covered by this comparison", platformMatrix: "Software support across major CPUs and GPUs", numericalMatrix: "Numerical algorithms and precision support", capabilitySoftware: "Capability / software", supportLevel: "Support", optimizationLevel: "Optimization", versionLicense: "Version and license", methodSoftware: "Algorithm / software", targetPlatforms: "Target platforms", inputPrecision: "Input precision", computePrecision: "Compute precision", accumulationPrecision: "Accumulation precision", outputPrecision: "Output precision", mixedPrecision: "Mixed precision", precisionEmulation: "Precision emulation", distributedSupport: "Distributed execution", coverageGaps: "Coverage gaps", nextAction: "Next research action", researchHistory: "Research history and individual findings", researchHistoryLead: "Inspect provenance and extracted findings for each research run.", high: "high", medium: "medium", low: "low", deployed: "deployed", standardized: "standardized", sampling: "sampling", announced: "announced", prototype: "prototype", research: "research", uncertain: "uncertain", production: "production", partial: "partial", experimental: "experimental", community: "community", notVerified: "not verified", vendorTuned: "vendor tuned", architectureTuned: "architecture tuned", portable: "portable", generic: "generic", researchArtifact: "research artifact", native: "native", libraryDependent: "library dependent", singleNode: "single node"
    }
  };

  const domainLabels = {
    ja: {architecture: "アーキテクチャ", "system-software": "システムソフトウェア", applications: "アプリケーション", "cross-cutting": "分野横断"},
    en: {architecture: "Architecture", "system-software": "System software", applications: "Applications", "cross-cutting": "Cross-cutting"}
  };
  const roadmapDomainLabels = {
    ja: {hardware: "ハードウェア", "system-software": "システムソフトウェア", applications: "アプリケーション", "cross-cutting": "分野横断"},
    en: {hardware: "Hardware", "system-software": "System software", applications: "Applications", "cross-cutting": "Cross-cutting"}
  };
  const statusKeys = {"not-started": "statusNotStarted", partial: "statusPartial", reviewed: "statusReviewed", retired: "statusRetired"};
  const roadmapGroupKeys = {"memory-products": "memoryProducts", "3d-integration": "integration3d", "system-enablers": "systemEnablers"};
  const maturityKeys = {commercial: "commercial", sample: "sample", standard: "standard", target: "target", concept: "concept", undated: "undated"};
  const timingBasisKeys = {observed: "observed", "standard-release": "standardRelease", "vendor-target": "vendorTarget", "no-public-date": "noPublicDate"};
  const sourceDateRecords = new Map(
    (data.source_date_index?.records || []).map((record) => [record.source_id, record])
  );
  let activeCategory = "all";
  let language = readLanguage();
  let activeTopicId = null;
  let activeTopicSection = null;
  let activeRoadmapMilestoneId = null;

  function readLanguage() {
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (requested === "ja" || requested === "en") return requested;
    try {
      const stored = window.localStorage.getItem("openfs-language");
      if (stored === "ja" || stored === "en") return stored;
    } catch (_error) {
      // Storage is optional.
    }
    return "ja";
  }

  function rememberLanguage(value) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", value);
    window.history.replaceState(null, "", url);
    try {
      window.localStorage.setItem("openfs-language", value);
    } catch (_error) {
      // Storage is optional.
    }
  }

  function tr(key) { return copy[language][key] || key; }
  function categoryLabel(categoryId) {
    const category = data.catalog_taxonomy.categories.find((item) => item.category_id === categoryId);
    return category ? category[`title_${language}`] : categoryId;
  }
  function formatJst(value) {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Tokyo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date(value));
    const item = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return `${item.year}-${item.month}-${item.day}-${item.hour}:${item.minute}:${item.second} JST`;
  }
  function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  }
  function setRoadmapLinkTitle(element, value) {
    const breakAt = value.indexOf("（");
    if (breakAt <= 0) {
      element.textContent = value;
      return;
    }
    element.append(value.slice(0, breakAt), document.createElement("wbr"), value.slice(breakAt));
  }

  function applyStaticCopy() {
    document.documentElement.lang = language;
    const memoryEntry = document.getElementById("memory-expert-entry");
    if (memoryEntry && memoryEntry.tagName === "A") {
      const entryUrl = new URL(memoryEntry.href);
      entryUrl.searchParams.set("lang", language);
      memoryEntry.href = entryUrl.href;
    }
    document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = tr(element.dataset.i18n); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { element.placeholder = tr(element.dataset.i18nPlaceholder); });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => { element.setAttribute("aria-label", tr(element.dataset.i18nAriaLabel)); });
    document.querySelectorAll("[data-language]").forEach((button) => {
      const selected = button.dataset.language === language;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function renderSummary() {
    const siteUpdated = document.getElementById("site-updated");
    siteUpdated.href = data.site.commit_url;
    siteUpdated.textContent = `${tr("siteUpdated")} ${formatJst(data.site.updated_at)} · ${data.site.commit_sha.slice(0, 7)}`;
    setText("metric-topics", data.baseline.topic_count);
    setText("metric-roadmaps", data.roadmaps.length);
    setText("metric-planners", 1);
    setText("catalog-as-of", data.catalog_as_of);
    setText("baseline-id", data.baseline.baseline_id);
    setText("baseline-detail", `${tr("revision")} ${data.baseline.catalog_revision} / ${tr("officialSources")} ${data.baseline.official_source_count}`);
    setText("gap-summary", `${tr("openGaps")}: ${data.baseline.open_gap_ids.join(", ") || tr("none")}`);
    setText("license-status", `${tr("licenseLabel")}: ${data.publication.license}`);
  }

  function renderRoadmapHome() {
    const root = document.getElementById("roadmap-home-rows");
    if (!root) return;
    root.replaceChildren();
    data.roadmaps.slice(0, 5).forEach((roadmap) => {
      const row = document.createElement("tr");
      const titleCell = document.createElement("td");
      const link = document.createElement("a");
      link.className = "roadmap-title-link";
      link.href = `${roadmap.path}?v=${encodeURIComponent(data.site.commit_sha)}`;
      setRoadmapLinkTitle(link, language === "ja" ? roadmap.title_ja : roadmap.title_en);
      const count = document.createElement("span");
      count.className = "roadmap-row-note";
      count.textContent = `${roadmap.track_count} ${language === "ja" ? "トラック" : "tracks"} / ${roadmap.milestone_count} ${language === "ja" ? "項目" : "milestones"}`;
      titleCell.append(link, count);
      const domain = document.createElement("td");
      domain.textContent = categoryLabel(roadmap.catalog_category_id);
      const horizon = document.createElement("td");
      horizon.textContent = `${roadmap.horizon.start_year}-${roadmap.horizon.end_year}`;
      const asOf = document.createElement("td");
      asOf.textContent = roadmap.as_of;
      const consensus = document.createElement("td");
      consensus.textContent = statusLabel(roadmap.consensus_status);
      const updated = document.createElement("td");
      const commit = document.createElement("a");
      commit.href = roadmap.source_commit_url;
      commit.target = "_blank";
      commit.rel = "noopener noreferrer";
      commit.textContent = formatJst(roadmap.updated_at);
      updated.appendChild(commit);
      row.append(titleCell, domain, horizon, asOf, consensus, updated);
      root.appendChild(row);
    });
    document.getElementById("roadmap-home-empty").hidden = data.roadmaps.length !== 0;
  }

  function renderTechnologyCategories() {
    const root = document.getElementById("technology-categories");
    root.replaceChildren();
    data.technology_landscape.categories.forEach((category, index) => {
      const item = document.createElement("article");
      item.className = "category-item";
      const number = document.createElement("span");
      number.textContent = `${tr("area")} ${String(index + 1).padStart(2, "0")}`;
      const label = document.createElement("p");
      label.textContent = category[language];
      item.append(number, label);
      root.appendChild(item);
    });
  }

  function localized(item, field) {
    return item[`${field}_${language}`] || item[field] || "";
  }

  function referenceData() {
    return data.roadmap_reference_data || {terms: [], comparison_sets: []};
  }

  function referenceTermMap() {
    return new Map(referenceData().terms.map((term) => [term.term_id, term]));
  }

  function roadmapArtifactMap() {
    return new Map((data.roadmap_artifacts || []).map((roadmap) => [roadmap.roadmap_id, roadmap]));
  }

  function topicRoadmapIds(topic) {
    return new Set((topic?.related_roadmaps || []).map((roadmap) => roadmap.roadmap_id));
  }

  function relevantTermsForTopic(topic) {
    const roadmapIds = topicRoadmapIds(topic);
    return referenceData().terms.filter((term) => term.roadmap_ids.some((roadmapId) => roadmapIds.has(roadmapId)));
  }

  function currentTopic() {
    return data.topics.find((topic) => topic.topic_id === activeTopicId);
  }

  function aliasMatchesText(value, alias) {
    const lowerValue = String(value || "").toLocaleLowerCase();
    const lowerAlias = alias.toLocaleLowerCase();
    let start = lowerValue.indexOf(lowerAlias);
    while (start !== -1) {
      const end = start + lowerAlias.length;
      const asciiStart = /^[a-z0-9_]/i.test(alias);
      const asciiEnd = /[a-z0-9_]$/i.test(alias);
      const before = lowerValue[start - 1] || "";
      const after = lowerValue[end] || "";
      if ((!asciiStart || !/[a-z0-9_]/i.test(before)) && (!asciiEnd || !/[a-z0-9_]/i.test(after))) return true;
      start = lowerValue.indexOf(lowerAlias, start + 1);
    }
    return false;
  }

  function appendGlossaryText(root, value, topic = currentTopic()) {
    const entries = relevantTermsForTopic(topic)
      .flatMap((term) => term.aliases.map((alias) => ({alias, term})))
      .sort((left, right) => right.alias.length - left.alias.length);
    if (!value || entries.length === 0) {
      root.append(document.createTextNode(value || ""));
      return;
    }
    const byAlias = new Map(entries.map((entry) => [entry.alias.toLocaleLowerCase(), entry.term]));
    const escaped = entries.map((entry) => entry.alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const matcher = new RegExp(escaped.join("|"), "giu");
    let cursor = 0;
    let match;
    while ((match = matcher.exec(value)) !== null) {
      const alias = match[0];
      const start = match.index;
      const end = start + alias.length;
      const asciiStart = /^[A-Za-z0-9_]/.test(alias);
      const asciiEnd = /[A-Za-z0-9_]$/.test(alias);
      if ((asciiStart && /[A-Za-z0-9_]/.test(value[start - 1] || "")) || (asciiEnd && /[A-Za-z0-9_]/.test(value[end] || ""))) continue;
      root.append(document.createTextNode(value.slice(cursor, start)));
      const termId = byAlias.get(alias.toLocaleLowerCase()).term_id;
      const link = document.createElement("a");
      link.className = "glossary-term-link";
      link.href = `glossary/?term=${encodeURIComponent(termId)}&lang=${language}#${encodeURIComponent(termId)}`;
      link.textContent = alias;
      root.append(link);
      cursor = end;
    }
    root.append(document.createTextNode(value.slice(cursor)));
  }

  function referenceSource(sourceRef) {
    if (sourceRef.catalog_source_id) {
      const source = data.topic_decision_support.sources.find((entry) => entry.source_id === sourceRef.catalog_source_id);
      return source ? {roadmap: null, source} : null;
    }
    const roadmap = roadmapArtifactMap().get(sourceRef.roadmap_id);
    const source = roadmap?.sources.find((entry) => entry.source_id === sourceRef.source_id);
    return source ? {roadmap, source} : null;
  }

  function sourceDateRecordMap() {
    return sourceDateRecords;
  }

  function sourceDateMetadata(source, sourceId) {
    const record = sourceDateRecordMap().get(sourceId);
    if (!record) {
      if (source.published_at) return [`${tr("sourcePublicationDate")}: ${source.published_at}`];
      return [tr("sourceDateNotVerified")];
    }
    const labels = {
      publication: "sourcePublicationDate",
      update: "sourceUpdateDate",
      "publication-or-update": "sourcePublicationOrUpdateDate"
    };
    const values = record.source_dates.map((entry) => `${tr(labels[entry.kind])}: ${entry.value}`);
    if (!values.length) {
      values.push(tr(record.source_date_status === "not-stated" ? "sourceDateNotStated" : "sourceDateNotVerified"));
    }
    record.event_dates.forEach((entry) => values.push(`${tr("sourceEventDate")}: ${entry.value}`));
    if (record.openfs_verified_on) values.push(`${tr("sourceVerifiedOn")}: ${record.openfs_verified_on}`);
    return values;
  }

  function sourceMetadataText(source, sourceId, prefix = []) {
    return [...prefix, source.publisher, sourceId, ...sourceDateMetadata(source, sourceId)]
      .filter(Boolean).join(" · ");
  }

  function appendReferenceSourceList(root, sourceRefs) {
    sourceRefs.forEach((sourceRef) => {
      const match = referenceSource(sourceRef);
      if (!match) return;
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = match.source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = match.source.title;
      const publisher = document.createElement("span");
      const sourceId = sourceRef.catalog_source_id || sourceRef.source_id;
      publisher.textContent = sourceMetadataText(
        match.source,
        sourceId,
        match.roadmap ? [localized(match.roadmap, "title")] : []
      );
      item.append(link, publisher);
      root.append(item);
    });
  }

  function appendRoadmapLinks(root, roadmapIds, termId = null) {
    const artifacts = roadmapArtifactMap();
    roadmapIds.forEach((roadmapId) => {
      const roadmap = artifacts.get(roadmapId);
      if (!roadmap) return;
      const item = document.createElement("li");
      const link = document.createElement("a");
      const termQuery = termId ? `?term=${encodeURIComponent(termId)}&lang=${language}` : `?lang=${language}`;
      link.href = `roadmaps/${roadmap.slug}/${termQuery}`;
      link.textContent = localized(roadmap, "title");
      item.append(link);
      root.append(item);
    });
  }

  function roadmapSourceMap() {
    return new Map((data.memory_roadmap?.sources || []).map((source) => [source.source_id, source]));
  }

  function renderRoadmapLegend() {
    const root = document.getElementById("roadmap-legend");
    root.replaceChildren();
    ["commercial", "sample", "standard", "target", "concept", "undated"].forEach((maturity) => {
      const item = document.createElement("span");
      item.className = `legend-item maturity-${maturity}`;
      item.textContent = tr(maturityKeys[maturity]);
      root.appendChild(item);
    });
  }

  function renderRoadmapTimeline() {
    const roadmap = data.memory_roadmap;
    const root = document.getElementById("memory-roadmap-timeline");
    root.replaceChildren();
    if (!roadmap) return;

    const technologies = roadmap.technologies.filter(
      (technology) => activeRoadmapGroup === "all" || technology.group === activeRoadmapGroup
    );
    const years = [];
    for (let year = roadmap.horizon.start_year; year <= roadmap.horizon.end_year; year += 1) years.push(year);

    const table = document.createElement("table");
    table.className = "roadmap-table";
    const head = document.createElement("thead");
    const headRow = document.createElement("tr");
    [tr("technologyColumn"), tr("vendorColumn"), ...years, tr("undatedColumn")].forEach((label, index) => {
      const cell = document.createElement("th");
      cell.textContent = label;
      if (index === 0) cell.className = "roadmap-tech-column";
      if (index === 1) cell.className = "roadmap-vendor-column";
      headRow.appendChild(cell);
    });
    head.appendChild(headRow);

    const body = document.createElement("tbody");
    technologies.forEach((technology) => {
      const lanes = roadmap.lanes.filter((lane) => lane.technology_id === technology.technology_id);
      lanes.forEach((lane, laneIndex) => {
        const row = document.createElement("tr");
        if (laneIndex === 0) {
          const technologyCell = document.createElement("th");
          technologyCell.scope = "rowgroup";
          technologyCell.rowSpan = lanes.length;
          technologyCell.className = "roadmap-tech-column roadmap-technology-cell";
          const technologyName = document.createElement("strong");
          technologyName.textContent = localized(technology, "name");
          const technologyGroup = document.createElement("span");
          technologyGroup.textContent = tr(roadmapGroupKeys[technology.group]);
          technologyCell.append(technologyName, technologyGroup);
          row.appendChild(technologyCell);
        }

        const vendorCell = document.createElement("th");
        vendorCell.scope = "row";
        vendorCell.className = "roadmap-vendor-column roadmap-vendor-cell";
        const vendor = document.createElement("strong");
        vendor.textContent = lane.vendor;
        const scope = document.createElement("span");
        scope.textContent = localized(lane, "scope");
        vendorCell.append(vendor, scope);
        row.appendChild(vendorCell);

        [...years, null].forEach((year) => {
          const cell = document.createElement("td");
          const milestones = lane.milestones.filter((milestone) => milestone.year === year);
          milestones.forEach((milestone) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = `roadmap-milestone maturity-${milestone.maturity}`;
            button.textContent = localized(milestone, "label");
            button.setAttribute("aria-haspopup", "dialog");
            button.addEventListener("click", () => openRoadmapMilestone(milestone.milestone_id));
            cell.appendChild(button);
          });
          row.appendChild(cell);
        });
        body.appendChild(row);
      });
    });
    table.append(head, body);
    root.appendChild(table);
  }

  function appendSourceList(root, sourceIds) {
    const sources = roadmapSourceMap();
    sourceIds.forEach((sourceId) => {
      const source = sources.get(sourceId);
      if (!source) return;
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = source.title;
      const publisher = document.createElement("span");
      publisher.textContent = sourceMetadataText(source, sourceId);
      item.append(link, publisher);
      root.appendChild(item);
    });
  }

  function renderMemoryTechnologyDetails() {
    const roadmap = data.memory_roadmap;
    const root = document.getElementById("memory-technology-details");
    root.replaceChildren();
    if (!roadmap) return;
    roadmap.technologies
      .filter((technology) => activeRoadmapGroup === "all" || technology.group === activeRoadmapGroup)
      .forEach((technology) => {
        const details = document.createElement("details");
        details.className = "memory-technology-note";
        const toggle = document.createElement("summary");
        const name = document.createElement("strong");
        name.textContent = localized(technology, "name");
        const summary = document.createElement("span");
        summary.textContent = localized(technology, "summary");
        toggle.append(name, summary);
        const body = document.createElement("div");
        body.className = "memory-technology-note-body";
        const stateTitle = document.createElement("h4");
        stateTitle.textContent = tr("currentState");
        const state = document.createElement("p");
        state.textContent = localized(technology, "current_state");
        const implicationsTitle = document.createElement("h4");
        implicationsTitle.textContent = tr("hpciImplications");
        const implications = document.createElement("p");
        implications.textContent = localized(technology, "hpci_implications");
        const sourcesTitle = document.createElement("h4");
        sourcesTitle.textContent = tr("publicSources");
        const sources = document.createElement("ul");
        sources.className = "source-list memory-source-list";
        appendSourceList(sources, technology.source_ids);
        body.append(stateTitle, state, implicationsTitle, implications, sourcesTitle, sources);
        details.append(toggle, body);
        root.appendChild(details);
      });
  }

  function renderMemoryRoadmap() {
    const roadmap = data.memory_roadmap;
    const section = document.getElementById("memory-roadmap");
    section.hidden = !roadmap;
    if (!roadmap) return;
    setText("memory-roadmap-title", localized(roadmap, "title"));
    setText("memory-roadmap-summary", localized(roadmap, "summary"));
    setText("memory-roadmap-as-of", roadmap.as_of);
    setText("memory-roadmap-research-status", statusLabel(roadmap.research_status));
    setText("memory-roadmap-coverage-status", statusLabel(roadmap.coverage_status));
    setText("memory-roadmap-consensus-status", statusLabel(roadmap.consensus_status));
    setText("memory-roadmap-caveat", localized(roadmap, "caveat"));
    const gaps = document.getElementById("memory-roadmap-gaps");
    gaps.replaceChildren();
    roadmap.coverage_gaps.forEach((gap) => {
      const item = document.createElement("li");
      item.textContent = `${gap.priority} · ${localized(gap, "statement")}`;
      gaps.appendChild(item);
    });
    document.querySelectorAll("[data-roadmap-group]").forEach((button) => {
      button.classList.toggle("active", button.dataset.roadmapGroup === activeRoadmapGroup);
    });
    renderRoadmapLegend();
    renderRoadmapTimeline();
    renderMemoryTechnologyDetails();
  }

  function renderTopics() {
    const query = document.getElementById("topic-search").value.trim().toLocaleLowerCase(language);
    const root = document.getElementById("topic-rows");
    root.replaceChildren();
    const filtered = data.topics.filter((topic) => {
      const categoryMatch = activeCategory === "all" || topic.catalog_category_id === activeCategory;
      const searchText = [topic.catalog_code, topic.topic_id, topic.title_ja, topic.title_en, topic.summary_ja, topic.summary_en, ...(topic.research_units || []).flatMap((unit) => [unit.title_ja, unit.title_en, unit.question_ja, unit.question_en]), categoryLabel(topic.catalog_category_id)].join(" ").toLocaleLowerCase(language);
      return categoryMatch && (!query || searchText.includes(query));
    });

    filtered.forEach((topic) => {
      const row = document.createElement("tr");
      const idCell = document.createElement("td");
      idCell.className = "topic-id";
      idCell.textContent = topic.catalog_code;
      const titleCell = document.createElement("td");
      const titleButton = document.createElement("button");
      titleButton.type = "button";
      titleButton.className = "topic-link";
      titleButton.setAttribute("aria-haspopup", "dialog");
      const titleText = document.createElement("span");
      titleText.className = "topic-link-title";
      titleText.textContent = language === "ja" ? topic.title_ja : topic.title_en;
      const resultState = document.createElement("span");
      const resultCount = topic.decision_item_count || topic.research_finding_count;
      resultState.className = `topic-result-state${resultCount ? " available" : ""}`;
      resultState.textContent = topic.decision_item_count
        ? `${tr("decisionAvailable")} ${topic.decision_item_count}`
        : topic.research_finding_count
          ? `${tr("findingAvailable")} ${topic.research_finding_count}`
          : tr("summaryPending");
      titleButton.append(titleText, resultState);
      titleButton.addEventListener("click", () => openTopicDetail(topic.topic_id));
      titleCell.appendChild(titleButton);
      const domainCell = document.createElement("td");
      domainCell.textContent = categoryLabel(topic.catalog_category_id);
      const verificationCell = document.createElement("td");
      const verification = document.createElement("button");
      const verificationCount = topic.ai_verification?.independent_review_count || 0;
      verification.type = "button";
      verification.className = `tag topic-verification-button verification-${topic.ai_verification?.verification_state || "unverified"}`;
      verification.textContent = tr("independentAIReviews").replace("{count}", String(verificationCount));
      verification.setAttribute("aria-haspopup", "dialog");
      verification.addEventListener("click", () => openTopicDetail(topic.topic_id, "verification"));
      verificationCell.appendChild(verification);
      const updatedCell = document.createElement("td");
      if (topic.last_updated_at) {
        const updatedButton = document.createElement("button");
        updatedButton.type = "button";
        updatedButton.className = "topic-update-button";
        updatedButton.textContent = formatJst(topic.last_updated_at);
        updatedButton.setAttribute("aria-haspopup", "dialog");
        updatedButton.title = language === "ja"
          ? "技術内容を更新した調査履歴を表示"
          : "Show the research history that updated the technical content";
        updatedButton.addEventListener("click", () => openTopicDetail(topic.topic_id, "research-history"));
        updatedCell.appendChild(updatedButton);
      } else {
        updatedCell.textContent = tr("noPublicUpdate");
      }
      const gapCell = document.createElement("td");
      gapCell.className = "topic-gap-count";
      if (topic.coverage_gap_count > 0) {
        const gapButton = document.createElement("button");
        gapButton.type = "button";
        gapButton.className = "topic-gap-button";
        gapButton.textContent = String(topic.coverage_gap_count);
        gapButton.setAttribute("aria-haspopup", "dialog");
        gapButton.setAttribute("aria-label", tr("coverageGapButtonLabel").replace("{count}", String(topic.coverage_gap_count)));
        gapButton.addEventListener("click", () => openTopicDetail(topic.topic_id, "coverage-gaps"));
        gapCell.appendChild(gapButton);
      } else {
        gapCell.textContent = "0";
      }
      row.append(idCell, titleCell, domainCell, verificationCell, updatedCell, gapCell);
      root.appendChild(row);
    });
    document.getElementById("topic-empty").hidden = filtered.length !== 0;
  }

  function renderTopicCategoryFilter() {
    const root = document.getElementById("topic-category-filter");
    if (!root) return;
    root.replaceChildren();
    [{category_id: "all", title_ja: tr("all"), title_en: tr("all")}, ...data.catalog_taxonomy.categories]
      .forEach((category) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.category = category.category_id;
        button.textContent = category.category_id === "all" ? tr("all") : (category[`short_title_${language}`] || category[`title_${language}`]);
        button.title = category.category_id === "all" ? tr("all") : category[`title_${language}`];
        button.setAttribute("aria-label", button.title);
        button.setAttribute("aria-pressed", String(activeCategory === category.category_id));
        button.classList.toggle("active", activeCategory === category.category_id);
        button.addEventListener("click", () => {
          activeCategory = category.category_id;
          renderTopicCategoryFilter();
          renderTopics();
        });
        root.append(button);
      });
  }

  function statusLabel(value) {
    const labels = {
      provisional: "provisional",
      accepted: "accepted",
      "met-declared-scope": "coverageMet",
      "profile-coverage-incomplete": "profileIncomplete",
      "official-source-scan-incomplete": "officialScanIncomplete",
      incomplete: "consensusIncomplete"
    };
    return tr(labels[value] || value);
  }

  function summariesForTopic(topicId) {
    return data.research_summaries
      .filter((summary) => (summary.catalog_topic_ids || summary.topic_ids).includes(topicId))
      .map((summary) => ({
        ...summary,
        findings: summary.findings.filter((finding) => (finding.catalog_topic_ids || finding.topic_ids).includes(topicId))
      }))
      .filter((summary) => summary.findings.length > 0)
      .sort((left, right) => (
        right.findings.length - left.findings.length
        || right.generated_at.localeCompare(left.generated_at)
      ));
  }

  function consensusReceiptForFinding(finding) {
    if (!finding.consensus_receipt_id) return null;
    return data.consensus_receipts.find(
      (receipt) => receipt.receipt_id === finding.consensus_receipt_id
    ) || null;
  }

  function appendReceiptMeta(root, label, value) {
    const item = document.createElement("div");
    const term = document.createElement("dt");
    term.textContent = label;
    const description = document.createElement("dd");
    description.textContent = value;
    item.append(term, description);
    root.appendChild(item);
  }

  function renderConsensusReceipt(finding) {
    const receipt = consensusReceiptForFinding(finding);
    if (!receipt) return null;
    const details = document.createElement("details");
    details.className = "consensus-receipt";
    const toggle = document.createElement("summary");
    const modelCount = new Set(
      receipt.participants
        .filter((participant) => participant.contribution !== "consensus-controller")
        .map((participant) => `${participant.provider}\u0000${participant.model_family}`)
    ).size;
    toggle.textContent = tr("consensusProof")
      .replace("{modelCount}", String(modelCount))
      .replace("{groupCount}", String(receipt.independence_group_count))
      .replace("{harnessCount}", String(receipt.harnesses.length));
    const body = document.createElement("div");
    body.className = "consensus-receipt-body";
    const title = document.createElement("h5");
    title.textContent = `${tr("consensusReceipt")} ${receipt.receipt_id}`;
    const meta = document.createElement("dl");
    meta.className = "consensus-receipt-meta";
    appendReceiptMeta(meta, tr("decision"), receipt.decision_id);
    appendReceiptMeta(meta, tr("decidedAt"), receipt.decided_at.slice(0, 10));
    appendReceiptMeta(meta, tr("policy"), receipt.policy_id);
    appendReceiptMeta(
      meta,
      tr("independenceGroup"),
      receipt.policy_result.independence_groups.join(", ")
    );

    const participantsTitle = document.createElement("h6");
    participantsTitle.textContent = tr("participants");
    const participants = document.createElement("div");
    participants.className = "receipt-list";
    receipt.participants.forEach((participant) => {
      const item = document.createElement("div");
      item.className = "receipt-list-item";
      const model = document.createElement("strong");
      model.textContent = `${participant.provider} / ${participant.model_family}`;
      const identity = document.createElement("p");
      identity.textContent = participant.agent_id;
      const attributes = document.createElement("dl");
      appendReceiptMeta(attributes, tr("agentRole"), participant.role);
      appendReceiptMeta(attributes, tr("independenceGroup"), participant.independence_group);
      appendReceiptMeta(attributes, tr("promptProfile"), participant.prompt_profile);
      appendReceiptMeta(attributes, tr("contribution"), participant.contribution);
      if (participant.assessment_id) {
        appendReceiptMeta(attributes, tr("assessment"), participant.assessment_id);
      }
      item.append(model, identity, attributes);
      participants.appendChild(item);
    });

    const harnessesTitle = document.createElement("h6");
    harnessesTitle.textContent = tr("harnesses");
    const harnesses = document.createElement("div");
    harnesses.className = "receipt-list";
    receipt.harnesses.forEach((harness) => {
      const item = document.createElement("div");
      item.className = "receipt-list-item harness-item";
      const name = document.createElement("a");
      name.href = harness.repository_url;
      name.target = "_blank";
      name.rel = "noopener noreferrer";
      name.textContent = harness.name;
      const run = document.createElement("p");
      run.textContent = `${tr("run")}: ${harness.run_id}`;
      const commit = document.createElement("a");
      commit.href = `${harness.repository_url}/commit/${harness.commit_sha}`;
      commit.target = "_blank";
      commit.rel = "noopener noreferrer";
      commit.textContent = `${tr("commit")}: ${harness.commit_sha}`;
      item.append(name, run, commit);
      harnesses.appendChild(item);
    });
    body.append(title, meta, participantsTitle, participants, harnessesTitle, harnesses);
    details.append(toggle, body);
    return details;
  }

  function appendDeveloperIdentity(root, record) {
    const line = document.createElement("p");
    line.className = "provenance-developer";
    const label = document.createElement("span");
    label.textContent = `${tr("modelDeveloper")}: `;
    line.appendChild(label);
    if (record.developer_organization && record.developer_url) {
      const link = document.createElement("a");
      link.href = record.developer_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = record.developer_organization;
      line.appendChild(link);
    } else {
      line.appendChild(document.createTextNode(record.developer_organization || tr("notRecorded")));
    }
    root.appendChild(line);
  }

  function renderTopicVerification(root, topic) {
    const provenance = topic.ai_verification || {
      independent_review_count: 0,
      verification_state: "unverified",
      scope_consensus_status: "incomplete",
      research_records: [],
      independent_reviewers: [],
      harnesses: [],
      receipt_ids: []
    };
    const details = document.createElement("details");
    details.id = "topic-section-verification";
    details.className = `topic-ai-provenance verification-${provenance.verification_state}`;
    details.open = activeTopicSection === "verification";
    details.setAttribute("tabindex", "-1");
    const toggle = document.createElement("summary");
    toggle.textContent = `${tr("verificationDetails")} · ${tr("independentAIReviews").replace("{count}", String(provenance.independent_review_count))}`;
    const body = document.createElement("div");
    body.className = "topic-ai-provenance-body";
    const lead = document.createElement("p");
    lead.className = "topic-ai-provenance-lead";
    lead.textContent = tr("verificationDetailsLead");
    body.appendChild(lead);

    const authorHeading = document.createElement("h4");
    authorHeading.textContent = tr("researchContributors");
    body.appendChild(authorHeading);
    if (!provenance.research_records.length) {
      const empty = document.createElement("p");
      empty.className = "provenance-empty";
      empty.textContent = tr("noResearchProvenance");
      body.appendChild(empty);
    } else {
      const records = document.createElement("div");
      records.className = "topic-provenance-records";
      provenance.research_records.forEach((record) => {
        const item = document.createElement("article");
        const model = document.createElement("strong");
        model.textContent = `${tr("modelLabel")}: ${record.model_identity || tr("notRecorded")}`;
        item.appendChild(model);
        appendDeveloperIdentity(item, record);
        const meta = document.createElement("dl");
        meta.className = "consensus-receipt-meta";
        appendReceiptMeta(meta, tr("researchUpdate"), record.update_id || tr("notRecorded"));
        appendReceiptMeta(meta, tr("researchUnitsLabel"), (record.research_unit_ids || []).join(", ") || tr("notRecorded"));
        appendReceiptMeta(meta, tr("generatedAt"), record.created_at ? formatJst(record.created_at) : tr("notRecorded"));
        appendReceiptMeta(meta, tr("providerLabel"), record.provider || tr("notRecorded"));
        if (record.model_id) appendReceiptMeta(meta, tr("modelIdLabel"), record.model_id);
        if (record.runtime_revision) appendReceiptMeta(meta, tr("runtimeRevision"), record.runtime_revision);
        if (record.reasoning_effort) appendReceiptMeta(meta, tr("reasoningEffort"), record.reasoning_effort);
        appendReceiptMeta(meta, tr("executionMode"), record.execution_mode || tr("notRecorded"));
        appendReceiptMeta(meta, tr("agentCount"), record.agent_count ?? tr("notRecorded"));
        appendReceiptMeta(meta, tr("modelCount"), record.model_count ?? tr("notRecorded"));
        appendReceiptMeta(meta, tr("retrievalCapability"), record.retrieval_capability || tr("notRecorded"));
        appendReceiptMeta(meta, tr("securityProfile"), record.security_profile_id || tr("notRecorded"));
        appendReceiptMeta(meta, tr("harnessRecord"), record.harness_id || tr("notRecorded"));
        item.appendChild(meta);
        if (record.base_commit && record.base_commit_url) {
          const commit = document.createElement("a");
          commit.href = record.base_commit_url;
          commit.target = "_blank";
          commit.rel = "noopener noreferrer";
          commit.textContent = `${tr("commit")}: ${record.base_commit}`;
          item.appendChild(commit);
        }
        records.appendChild(item);
      });
      body.appendChild(records);
    }

    const reviewerHeading = document.createElement("h4");
    reviewerHeading.textContent = tr("independentReviewers");
    body.appendChild(reviewerHeading);
    if (!provenance.independent_reviewers.length) {
      const empty = document.createElement("p");
      empty.className = "provenance-empty";
      empty.textContent = tr("noIndependentReviews");
      body.appendChild(empty);
    } else {
      const reviewers = document.createElement("div");
      reviewers.className = "topic-provenance-records";
      provenance.independent_reviewers.forEach((record) => {
        const item = document.createElement("article");
        const model = document.createElement("strong");
        model.textContent = `${tr("modelLabel")}: ${record.model_family || tr("notRecorded")}`;
        item.appendChild(model);
        appendDeveloperIdentity(item, record);
        const meta = document.createElement("dl");
        meta.className = "consensus-receipt-meta";
        appendReceiptMeta(meta, tr("providerLabel"), record.provider || tr("notRecorded"));
        appendReceiptMeta(meta, tr("agentRole"), record.role || tr("notRecorded"));
        appendReceiptMeta(meta, tr("independenceGroup"), record.independence_group || tr("notRecorded"));
        appendReceiptMeta(meta, tr("promptProfile"), record.prompt_profile || tr("notRecorded"));
        appendReceiptMeta(meta, tr("contribution"), record.contribution || tr("notRecorded"));
        appendReceiptMeta(meta, tr("assessment"), record.assessment_id || tr("notRecorded"));
        appendReceiptMeta(meta, tr("receiptRecords"), (record.receipt_ids || []).join(", ") || tr("notRecorded"));
        item.appendChild(meta);
        reviewers.appendChild(item);
      });
      body.appendChild(reviewers);
    }
    if (provenance.harnesses.length) {
      const harnessHeading = document.createElement("h4");
      harnessHeading.textContent = tr("harnesses");
      const harnesses = document.createElement("div");
      harnesses.className = "topic-provenance-records";
      provenance.harnesses.forEach((record) => {
        const item = document.createElement("article");
        const name = document.createElement("strong");
        name.textContent = record.name || record.harness_id;
        const repository = document.createElement("a");
        repository.href = record.repository_url;
        repository.target = "_blank";
        repository.rel = "noopener noreferrer";
        repository.textContent = record.repository_url;
        const meta = document.createElement("dl");
        meta.className = "consensus-receipt-meta";
        appendReceiptMeta(meta, tr("run"), record.run_id || tr("notRecorded"));
        appendReceiptMeta(meta, tr("commit"), record.commit_sha || tr("notRecorded"));
        item.append(name, repository, meta);
        if (record.commit_url) {
          const commit = document.createElement("a");
          commit.href = record.commit_url;
          commit.target = "_blank";
          commit.rel = "noopener noreferrer";
          commit.textContent = `${tr("commit")}: ${record.commit_sha}`;
          item.appendChild(commit);
        }
        harnesses.appendChild(item);
      });
      body.append(harnessHeading, harnesses);
    }
    if (provenance.independent_review_count >= 2 && provenance.scope_consensus_status !== "accepted") {
      const note = document.createElement("p");
      note.className = "provenance-warning";
      note.textContent = tr("verificationIncompleteNote");
      body.appendChild(note);
    }
    details.append(toggle, body);
    root.appendChild(details);
  }

  function appendMetaItem(root, label, value) {
    const item = document.createElement("div");
    const term = document.createElement("dt");
    term.textContent = label;
    const description = document.createElement("dd");
    description.textContent = value;
    item.append(term, description);
    root.appendChild(item);
  }

  function decisionProfileForTopic(topicId) {
    return data.topic_decision_support?.topic_profiles.find(
      (profile) => profile.topic_id === topicId
    ) || null;
  }

  function decisionSourceMap() {
    return new Map(
      (data.topic_decision_support?.sources || []).map((source) => [source.source_id, source])
    );
  }

  function decisionActorMap() {
    return new Map(
      (data.topic_decision_support?.actors || []).map((actor) => [actor.actor_id, actor])
    );
  }

  function enumLabel(value) {
    const keys = {
      "not-verified": "notVerified",
      "vendor-tuned": "vendorTuned",
      "architecture-tuned": "architectureTuned",
      "research-artifact": "researchArtifact",
      "library-dependent": "libraryDependent",
      "single-node": "singleNode"
    };
    return tr(keys[value] || value);
  }

  function renderDecisionSources(sourceIds) {
    const sourceMap = decisionSourceMap();
    const list = document.createElement("ul");
    list.className = "source-list decision-source-list";
    sourceIds.forEach((sourceId) => {
      const source = sourceMap.get(sourceId);
      if (!source) return;
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = source.title;
      const publisher = document.createElement("span");
      publisher.textContent = sourceMetadataText(source, sourceId);
      item.append(link, publisher);
      list.appendChild(item);
    });
    return list;
  }

  function renderDecisionDimensions(root, profile, topic) {
    const section = document.createElement("section");
    section.className = "decision-dimensions";
    const title = document.createElement("h3");
    title.textContent = tr("decisionDimensions");
    const list = document.createElement("div");
    list.className = "decision-dimension-list";
    profile.hpci_decision_dimensions.forEach((dimension) => {
      const item = document.createElement("article");
      const heading = document.createElement("strong");
      appendGlossaryText(heading, localized(dimension, "label"), topic);
      const question = document.createElement("p");
      appendGlossaryText(question, localized(dimension, "question"), topic);
      item.append(heading, question);
      list.appendChild(item);
    });
    section.append(title, list);
    root.appendChild(section);
  }

  function renderActorDetails(actorIds, actorMap) {
    const container = document.createElement("div");
    container.className = "decision-actors";
    actorIds.forEach((actorId) => {
      const actor = actorMap.get(actorId);
      if (!actor) return;
      const details = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = actor.name;
      const roles = document.createElement("p");
      roles.textContent = `${tr("actorRoles")}: ${localized(actor, "roles").join(" / ")}`;
      details.append(summary, roles);
      container.appendChild(details);
    });
    return container;
  }

  function renderTechnologyItem(item, actorMap, topic) {
    const article = document.createElement("article");
    article.className = `decision-item decision-stage-${item.stage}`;
    article.id = item.item_id;
    const header = document.createElement("div");
    header.className = "decision-item-header";
    const title = document.createElement("h5");
    appendGlossaryText(title, localized(item, "name"), topic);
    const badges = document.createElement("div");
    badges.className = "decision-badges";
    const stageBadgeKeys = {
      current: "stageCurrentBadge",
      "near-term": "stageNearTermBadge",
      research: "stageResearchBadge",
      contested: "stageContestedBadge"
    };
    [tr(stageBadgeKeys[item.stage]), enumLabel(item.maturity), `${tr("confidence")}: ${tr(item.confidence)}`].forEach((value) => {
      const badge = document.createElement("span");
      badge.textContent = value;
      badges.appendChild(badge);
    });
    header.append(title, badges);
    const timing = document.createElement("p");
    timing.className = "decision-timing";
    appendGlossaryText(timing, `${tr("timing")}: ${localized(item, "timing")}`, topic);
    const statement = document.createElement("p");
    statement.className = "decision-statement";
    appendGlossaryText(statement, localized(item, "statement"), topic);
    const relevanceTitle = document.createElement("strong");
    relevanceTitle.className = "decision-subtitle";
    relevanceTitle.textContent = tr("hpciRelevance");
    const relevance = document.createElement("p");
    appendGlossaryText(relevance, localized(item, "hpci_relevance"), topic);
    const conditionsTitle = document.createElement("strong");
    conditionsTitle.className = "decision-subtitle";
    conditionsTitle.textContent = tr("adoptionConditions");
    const conditions = document.createElement("ul");
    localized(item, "adoption_conditions").forEach((condition) => {
      const entry = document.createElement("li");
      appendGlossaryText(entry, condition, topic);
      conditions.appendChild(entry);
    });
    const actorsTitle = document.createElement("strong");
    actorsTitle.className = "decision-subtitle";
    actorsTitle.textContent = tr("actorsLabel");
    const sourcesTitle = document.createElement("strong");
    sourcesTitle.className = "decision-subtitle";
    sourcesTitle.textContent = tr("sourceEvidence");
    article.append(
      header, timing, statement, relevanceTitle, relevance,
      conditionsTitle, conditions
    );
    if (item.actor_ids.some((id) => actorMap.has(id))) article.append(actorsTitle, renderActorDetails(item.actor_ids, actorMap));
    article.append(sourcesTitle, renderDecisionSources(item.source_ids));
    article.append(topicFeedbackLink("technology", item.item_id, localized(item, "name")));
    return article;
  }

  function renderDecisionSections(root, profile, actorMap, topic) {
    const renderedItems = new Map();
    const stageOrder = ["current", "near-term", "research", "contested"];
    const stageLabels = {
      current: "currentStage", "near-term": "nearTermStage",
      research: "researchStage", contested: "contestedStage"
    };
    profile.sections.forEach((profileSection) => {
      const filtered = profileSection.items;
      if (!filtered.length) return;
      const section = document.createElement("section");
      section.className = "decision-technology-section";
      section.id = profileSection.section_id;
      const title = document.createElement("h3");
      appendGlossaryText(title, localized(profileSection, "title"), topic);
      const summary = document.createElement("p");
      summary.className = "decision-section-summary";
      appendGlossaryText(summary, localized(profileSection, "summary"), topic);
      section.append(title, summary);
      stageOrder.forEach((stage) => {
        const items = filtered.filter((item) => item.stage === stage);
        if (!items.length) return;
        const heading = document.createElement("h4");
        heading.className = `decision-stage-heading decision-stage-heading-${stage}`;
        heading.textContent = tr(stageLabels[stage]);
        const list = document.createElement("div");
        list.className = "decision-item-list";
        items.forEach((item) => {
          const key = JSON.stringify(Object.fromEntries(Object.keys(item).filter((key) => key !== "item_id").sort().map((key) => [key, item[key]])));
          const previous = renderedItems.get(key);
          if (!previous) {
            renderedItems.set(key, item.item_id);
            list.appendChild(renderTechnologyItem(item, actorMap, topic));
            return;
          }
          const reference = document.createElement("p");
          reference.id = item.item_id;
          const link = document.createElement("a");
          link.href = `#${previous}`;
          link.textContent = `${localized(item, "name")}: ${tr("sharedEvidence")}`;
          link.addEventListener("click", (event) => { event.preventDefault(); document.getElementById(previous)?.scrollIntoView({block: "start"}); });
          reference.appendChild(link);
          list.appendChild(reference);
        });
        section.append(heading, list);
      });
      root.appendChild(section);
    });
  }

  function renderPlatformMatrix(root) {
    const matrix = data.topic_decision_support.platform_matrix;
    const details = document.createElement("details");
    details.className = "decision-matrix";
    details.open = true;
    const toggle = document.createElement("summary");
    toggle.textContent = localized(matrix, "title");
    const description = document.createElement("p");
    description.textContent = localized(matrix, "summary");
    const wrap = document.createElement("div");
    wrap.className = "table-wrap decision-table-wrap";
    const table = document.createElement("table");
    table.className = "decision-matrix-table software-matrix";
    const head = document.createElement("thead");
    const headRow = document.createElement("tr");
    [tr("capabilitySoftware"), ...matrix.platforms.map((platform) => platform.name)].forEach((label) => {
      const cell = document.createElement("th");
      cell.textContent = label;
      headRow.appendChild(cell);
    });
    head.appendChild(headRow);
    const body = document.createElement("tbody");
    matrix.capabilities.forEach((capability) => {
      const groupRow = document.createElement("tr");
      groupRow.className = "matrix-group-row";
      const groupCell = document.createElement("th");
      groupCell.colSpan = matrix.platforms.length + 1;
      groupCell.textContent = localized(capability, "label");
      groupRow.appendChild(groupCell);
      body.appendChild(groupRow);
      capability.entries.forEach((entry) => {
        const row = document.createElement("tr");
        const software = document.createElement("th");
        const name = document.createElement("strong");
        name.textContent = entry.software_name;
        const meta = document.createElement("small");
        meta.textContent = `${entry.version_note} / ${entry.license_class}`;
        software.append(name, meta, topicFeedbackLink("platform-matrix", entry.entry_id, entry.software_name, [capability.capability_id]));
        row.appendChild(software);
        matrix.platforms.forEach((platform) => {
          const cell = document.createElement("td");
          if (entry.platform_ids.includes(platform.platform_id)) {
            const state = document.createElement("strong");
            state.textContent = `${enumLabel(entry.support_level)} / ${enumLabel(entry.optimization_level)}`;
            const note = document.createElement("span");
            note.textContent = localized(entry, "summary");
            cell.append(state, note);
          } else {
            cell.className = "matrix-empty-cell";
            cell.textContent = "-";
          }
          row.appendChild(cell);
        });
        body.appendChild(row);
      });
    });
    table.append(head, body);
    wrap.appendChild(table);
    details.append(toggle, description, wrap);
    root.appendChild(details);
  }

  function renderNumericalMatrix(root) {
    const matrix = data.topic_decision_support.numerical_method_matrix;
    const details = document.createElement("details");
    details.className = "decision-matrix numerical-decision-matrix";
    details.open = true;
    const toggle = document.createElement("summary");
    toggle.textContent = localized(matrix, "title");
    const description = document.createElement("p");
    description.textContent = localized(matrix, "summary");
    const platformMap = new Map(
      data.topic_decision_support.platform_matrix.platforms.map((platform) => [platform.platform_id, platform])
    );
    const wrap = document.createElement("div");
    wrap.className = "table-wrap decision-table-wrap";
    const table = document.createElement("table");
    table.className = "decision-matrix-table numerical-matrix";
    const head = document.createElement("thead");
    const headRow = document.createElement("tr");
    [
      tr("methodSoftware"), tr("targetPlatforms"), tr("inputPrecision"),
      tr("computePrecision"), tr("accumulationPrecision"), tr("outputPrecision"),
      tr("mixedPrecision"), tr("precisionEmulation"), tr("distributedSupport")
    ].forEach((label) => {
      const cell = document.createElement("th");
      cell.textContent = label;
      headRow.appendChild(cell);
    });
    head.appendChild(headRow);
    const body = document.createElement("tbody");
    matrix.methods.forEach((method) => {
      const groupRow = document.createElement("tr");
      groupRow.className = "matrix-group-row";
      const groupCell = document.createElement("th");
      groupCell.colSpan = 9;
      groupCell.textContent = `${localized(method, "name")} / ${localized(method, "purpose")}`;
      groupRow.appendChild(groupCell);
      body.appendChild(groupRow);
      method.implementations.forEach((implementation) => {
        const row = document.createElement("tr");
        const software = document.createElement("th");
        const name = document.createElement("strong");
        name.textContent = implementation.software_name;
        const meta = document.createElement("small");
        meta.textContent = `${enumLabel(implementation.support_level)} / ${implementation.license_class}`;
        software.append(name, meta, topicFeedbackLink("numerical-matrix", implementation.implementation_id, implementation.software_name, [method.method_id]));
        const values = [
          implementation.platform_ids.map((platformId) => platformMap.get(platformId)?.name || platformId).join(" / "),
          implementation.precision.input,
          implementation.precision.compute,
          implementation.precision.accumulation,
          implementation.precision.output,
          implementation.precision.mixed_precision,
          implementation.precision.emulation,
          enumLabel(implementation.distributed_support)
        ];
        row.appendChild(software);
        values.forEach((value) => {
          const cell = document.createElement("td");
          cell.textContent = value;
          row.appendChild(cell);
        });
        body.appendChild(row);
      });
    });
    table.append(head, body);
    wrap.appendChild(table);
    details.append(toggle, description, wrap);
    root.appendChild(details);
  }

  function renderCoverageGaps(root, profile) {
    const gapMap = new Map(
      data.topic_decision_support.coverage_gaps.map((gap) => [gap.gap_id, gap])
    );
    const gaps = profile.coverage_gap_ids.map((gapId) => gapMap.get(gapId)).filter(Boolean);
    if (!gaps.length) return;
    const details = document.createElement("details");
    details.id = "topic-section-coverage-gaps";
    details.className = "decision-gaps";
    details.open = activeTopicSection === "coverage-gaps";
    details.setAttribute("tabindex", "-1");
    const toggle = document.createElement("summary");
    toggle.textContent = `${tr("coverageGaps")} (${gaps.length})`;
    const list = document.createElement("div");
    list.className = "decision-gap-list";
    gaps.forEach((gap) => {
      const item = document.createElement("article");
      const title = document.createElement("strong");
      title.textContent = `${gap.gap_id} / ${gap.priority}`;
      const question = document.createElement("p");
      appendGlossaryText(question, localized(gap, "question"));
      const next = document.createElement("p");
      next.textContent = `${tr("nextAction")}: ${localized(gap, "next_action")}`;
      item.append(title, question, next);
      list.appendChild(item);
    });
    details.append(toggle, list);
    root.appendChild(details);
  }

  function renderResearchHistory(root, summaries, openByDefault = false) {
    if (!summaries.length) return;
    const history = document.createElement("details");
    history.id = "topic-section-research-history";
    history.className = "research-history";
    history.open = openByDefault;
    const toggle = document.createElement("summary");
    toggle.textContent = `${tr("researchHistory")} (${summaries.length})`;
    const lead = document.createElement("p");
    lead.className = "research-history-lead";
    lead.textContent = tr("researchHistoryLead");
    history.append(toggle, lead);
    summaries.forEach((summary) => {
      const section = document.createElement("section");
      section.className = "research-summary";
      const heading = document.createElement("div");
      heading.className = "research-summary-heading";
      const title = document.createElement("h3");
      title.textContent = localized(summary, "title");
      const status = document.createElement("span");
      status.className = "summary-status";
      status.textContent = statusLabel(summary.research_status);
      heading.append(title, status);
      const summaryText = document.createElement("p");
      summaryText.className = "research-summary-text";
      appendGlossaryText(summaryText, localized(summary, "summary"));
      const meta = document.createElement("dl");
      meta.className = "research-meta";
      appendMetaItem(meta, tr("sourceRun"), summary.source_run_id);
      appendMetaItem(meta, tr("generatedAt"), summary.generated_at.slice(0, 10));
      appendMetaItem(meta, tr("coverageStatus"), statusLabel(summary.coverage_status));
      appendMetaItem(meta, tr("consensusStatus"), statusLabel(summary.consensus_status));
      const findingsTitle = document.createElement("h4");
      findingsTitle.textContent = tr("findings");
      const findings = document.createElement("ol");
      findings.className = "finding-list";
      summary.findings.forEach((finding) => {
        const item = document.createElement("li");
        const statement = document.createElement("p");
        appendGlossaryText(statement, localized(finding, "statement"));
        const sourceLabel = document.createElement("span");
        sourceLabel.className = "source-label";
        sourceLabel.textContent = tr("sources");
        const sources = document.createElement("ul");
        sources.className = "source-list";
        finding.sources.forEach((source) => {
          const sourceItem = document.createElement("li");
          const link = document.createElement("a");
          link.href = source.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = source.title;
          const publisher = document.createElement("span");
          publisher.textContent = sourceMetadataText(source, source.source_id);
          sourceItem.append(link, publisher);
          sources.appendChild(sourceItem);
        });
        item.append(statement, sourceLabel, sources);
        const receipt = renderConsensusReceipt(finding);
        if (receipt) item.appendChild(receipt);
        findings.appendChild(item);
      });
      const caveat = document.createElement("aside");
      caveat.className = "summary-caveat";
      const caveatTitle = document.createElement("strong");
      caveatTitle.textContent = tr("sourceCaveat");
      const caveatText = document.createElement("p");
      appendGlossaryText(caveatText, localized(summary, "caveat"));
      caveat.append(caveatTitle, caveatText);
      section.append(heading, summaryText, meta, findingsTitle, findings, caveat);
      history.appendChild(section);
    });
    root.appendChild(history);
  }

  function topicFeedbackLink(kind, id, title, relatedIds = []) {
    return window.OpenFSFeedback.link({kind, id, title, relatedIds: [activeTopicId, ...relatedIds], path: `?topic=${encodeURIComponent(activeTopicId)}`});
  }

  function topicReferenceText(topic, profile) {
    const values = [topic.title_ja, topic.title_en, topic.summary_ja, topic.summary_en];
    (topic.research_units || []).forEach((unit) => values.push(
      unit.title_ja, unit.title_en, unit.question_ja, unit.question_en
    ));
    if (profile) {
      values.push(profile.summary_ja, profile.summary_en);
      profile.hpci_decision_dimensions.forEach((dimension) => values.push(
        dimension.label_ja, dimension.label_en, dimension.question_ja, dimension.question_en
      ));
      profile.sections.forEach((section) => {
        values.push(section.title_ja, section.title_en, section.summary_ja, section.summary_en);
        section.items.forEach((item) => values.push(
          item.name_ja, item.name_en, item.statement_ja, item.statement_en,
          item.hpci_relevance_ja, item.hpci_relevance_en,
          ...(item.adoption_conditions_ja || []), ...(item.adoption_conditions_en || [])
        ));
      });
    }
    return values.filter(Boolean).join("\n");
  }

  function matchedTopicTermIds(topic, profile) {
    const text = topicReferenceText(topic, profile);
    return new Set(relevantTermsForTopic(topic)
      .filter((term) => term.aliases.some((alias) => aliasMatchesText(text, alias)))
      .map((term) => term.term_id));
  }

  function topicComparisons(topic, profile) {
    const roadmapIds = topicRoadmapIds(topic);
    const termIds = matchedTopicTermIds(topic, profile);
    return referenceData().comparison_sets.filter((comparison) =>
      comparison.roadmap_ids.some((roadmapId) => roadmapIds.has(roadmapId)) &&
      comparison.rows.some((row) => termIds.has(row.term_id))
    );
  }

  function resolveTopicComparisons(topic, profile, comparisonRefs = null) {
    if (!comparisonRefs) {
      return topicComparisons(topic, profile).map((comparison) => ({comparison, termIds: null}));
    }
    const comparisons = new Map(referenceData().comparison_sets.map((comparison) => [comparison.comparison_id, comparison]));
    return comparisonRefs.map((reference) => ({
      comparison: comparisons.get(reference.comparison_id),
      termIds: new Set(reference.term_ids || [])
    })).filter((entry) => entry.comparison);
  }

  function renderTopicComparisons(root, topic, profile, options = {}) {
    const {
      comparisonRefs = null,
      embedded = false,
      instanceId = "",
      profileItems = [],
      termItemRefs = []
    } = options;
    const comparisons = resolveTopicComparisons(topic, profile, comparisonRefs);
    if (!comparisons.length) return;
    const terms = referenceTermMap();
    const container = document.createElement("section");
    container.className = `topic-reference-section${embedded ? " topic-reference-embedded" : ""}`;
    if (!embedded) {
      const heading = document.createElement("h3");
      heading.textContent = tr("catalogComparisons");
      const lead = document.createElement("p");
      lead.className = "topic-reference-lead";
      lead.textContent = tr("catalogComparisonsLead");
      container.append(heading, lead);
    }
    comparisons.forEach(({comparison, termIds}) => {
      const section = document.createElement("section");
      section.className = "technology-comparison";
      section.id = `catalog-comparison-${comparison.comparison_id}${instanceId ? `-${instanceId}` : ""}`;
      const title = document.createElement("h4");
      title.textContent = localized(comparison, "title");
      const summary = document.createElement("p");
      summary.className = "technology-comparison-summary";
      summary.textContent = localized(comparison, "summary");
      const use = document.createElement("p");
      use.className = "technology-comparison-use";
      const useLabel = document.createElement("strong");
      useLabel.textContent = `${tr("decisionUse")}: `;
      use.append(useLabel, document.createTextNode(localized(comparison, "decision_use")));
      const wrap = document.createElement("div");
      wrap.className = "technology-comparison-wrap";
      const table = document.createElement("table");
      table.className = "technology-comparison-table";
      const head = document.createElement("thead");
      const headRow = document.createElement("tr");
      const termHead = document.createElement("th");
      termHead.textContent = language === "ja" ? "技術" : "Technology";
      headRow.append(termHead);
      comparison.columns.forEach((column) => {
        const cell = document.createElement("th");
        cell.textContent = localized(column, "label");
        headRow.append(cell);
      });
      head.append(headRow);
      const body = document.createElement("tbody");
      comparison.rows.filter((row) => !termIds || termIds.has(row.term_id)).forEach((row) => {
        const item = document.createElement("tr");
        const termCell = document.createElement("th");
        termCell.scope = "row";
        const term = terms.get(row.term_id);
        if (!term) return;
        const termLink = document.createElement("a");
        termLink.className = "comparison-term-link";
        termLink.href = `glossary/?term=${encodeURIComponent(row.term_id)}&lang=${language}#${encodeURIComponent(row.term_id)}`;
        termLink.textContent = localized(term, "label");
        const sources = document.createElement("div");
        sources.className = "comparison-row-sources";
        row.source_refs.forEach((sourceRef) => {
          const match = referenceSource(sourceRef);
          if (!match) return;
          const link = document.createElement("a");
          link.href = match.source.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = match.source.title;
          const meta = document.createElement("span");
          const sourceId = sourceRef.catalog_source_id || sourceRef.source_id;
          meta.textContent = sourceMetadataText(match.source, sourceId);
          sources.append(link, meta);
        });
        const linkedItemIds = new Set(
          termItemRefs.find((reference) => reference.term_id === row.term_id)?.item_ids || []
        );
        const itemStages = Array.from(new Set(profileItems
          .filter((profileItem) => linkedItemIds.has(profileItem.item_id))
          .map((profileItem) => profileItem.stage)));
        if (itemStages.length) {
          const stages = document.createElement("div");
          stages.className = "comparison-stage-badges";
          const labels = {
            current: "stageCurrentBadge", "near-term": "stageNearTermBadge",
            research: "stageResearchBadge", contested: "stageContestedBadge"
          };
          itemStages.forEach((stage) => {
            const badge = document.createElement("span");
            badge.className = `comparison-stage-badge comparison-stage-${stage}`;
            badge.textContent = tr(labels[stage]);
            stages.appendChild(badge);
          });
          termCell.append(termLink, stages, sources);
        } else {
          termCell.append(termLink, sources);
        }
        item.append(termCell);
        comparison.columns.forEach((column) => {
          const cell = document.createElement("td");
          const value = row.cells.find((entry) => entry.column_id === column.column_id);
          cell.textContent = localized(value, "text");
          item.append(cell);
        });
        body.append(item);
      });
      table.append(head, body);
      wrap.append(table);
      const caveat = document.createElement("p");
      caveat.className = "technology-comparison-caveat";
      const caveatLabel = document.createElement("strong");
      caveatLabel.textContent = `${tr("comparisonCaveat")}: `;
      caveat.append(caveatLabel, document.createTextNode(localized(comparison, "caveat")));
      if (embedded) section.append(title, wrap, caveat);
      else section.append(title, summary, use, wrap, caveat);
      if (!embedded) {
        const roadmapTitle = document.createElement("strong");
        roadmapTitle.className = "comparison-roadmap-title";
        roadmapTitle.textContent = tr("comparisonRoadmaps");
        const roadmapLinks = document.createElement("ul");
        roadmapLinks.className = "related-roadmap-list comparison-roadmap-links";
        appendRoadmapLinks(roadmapLinks, comparison.roadmap_ids);
        section.append(roadmapTitle, roadmapLinks);
      }
      container.append(section);
    });
    root.append(container);
  }

  function renderTopicOverview(root, profile, topic) {
    const overview = document.createElement("section");
    overview.className = "topic-results-overview decision-overview structured-topic-overview";
    const heading = document.createElement("h3");
    heading.textContent = tr("topicOverview");
    const text = document.createElement("p");
    appendGlossaryText(text, localized(profile, "summary"), topic);
    const notice = document.createElement("p");
    notice.className = "decision-provisional-notice";
    notice.textContent = tr("provisionalNotice");
    overview.append(heading, text, notice);
    root.appendChild(overview);
  }

  function renderRelatedSurfaces(root, profile) {
    if (!profile.related_surface_ids.length) return;
    const heading = document.createElement("h3");
    heading.className = "related-tables-heading";
    heading.textContent = tr("relatedTables");
    root.appendChild(heading);
    if (profile.related_surface_ids.includes("platform-software")) renderPlatformMatrix(root);
    if (profile.related_surface_ids.includes("numerical-methods")) renderNumericalMatrix(root);
  }

  function renderRoadmapReferences(root, roadmapIds, embedded = false) {
    if (!roadmapIds?.length) return;
    const section = document.createElement("section");
    section.className = embedded ? "unit-roadmaps" : "topic-related-roadmaps";
    const heading = document.createElement(embedded ? "h4" : "h3");
    heading.textContent = embedded ? tr("unitRoadmaps") : tr("relatedRoadmaps");
    const list = document.createElement("ul");
    list.className = "related-roadmap-list";
    appendRoadmapLinks(list, roadmapIds);
    section.append(heading, list);
    root.appendChild(section);
  }

  function renderRelatedTopics(root, topic) {
    if (!topic.related_topic_ids?.length) return;
    const section = document.createElement("section");
    section.className = "roadmap-related-topics topic-related-topics";
    const heading = document.createElement("h3");
    heading.textContent = tr("relatedTopics");
    section.append(heading, topicLinks(topic.related_topic_ids));
    root.appendChild(section);
  }

  function renderMemoryEvidenceScope(root, topic) {
    const scope = document.createElement("section");
    scope.id = "TDS-NVM26-EVALUATION-SCOPE";
    const heading = document.createElement("h5");
    heading.textContent = language === "ja" ? "メモリ素子から計算システムまでの評価範囲" : "Evidence from memory devices to computing systems";
    scope.append(heading);
    const evidence = language === "ja" ? [
      "公開根拠に基づく単一AIの暫定整理で、独立検証は未完了です。NANDとHBFは記憶媒体・実装、CXLは接続規格、CIMとPIMは演算配置に関わります。",
      "素子・アレイでは容量、ビット数、温度、保持、耐久性、ばらつき、ディスターブ、歩留まりを確認します。回路・チップではADC/DAC、周辺回路、精度、校正、読書き、通信を含めて電力と遅延を評価します。アプリ・システムでは同じ入力と品質条件で、転送を含む総実行時間と電力、ソフトウェア、障害対応、価格、供給を確認します。",
      "素子の省電力やアレイ内部のTOPS/Wを、アプリ全体の性能や消費電力へ直接換算できません。OCTRAMの公開例はDRAMの研究実証です。会議のセッション名だけで不揮発性メモリとは分類できません。"
    ] : [
      "This provisional single-AI review draws on public evidence. Independent verification remains incomplete. NAND and HBF concern storage media and implementation, CXL specifies connectivity, and CIM and PIM describe where computation takes place.",
      "Device and array evaluation covers capacity, bits, temperature, retention, endurance, variability, disturb and yield. Circuit and chip evaluation covers power and latency including ADC/DAC, peripherals, accuracy, calibration, reads and writes, and communication. Application and system evaluation matches inputs and quality and covers end-to-end time and power including transfers, software, fault handling, price and supply.",
      "Device energy savings and array-level TOPS/W cannot establish whole-application performance or power. The published OCTRAM example demonstrates a DRAM research device. A conference session title does not establish non-volatile classification."
    ];
    evidence.forEach((text) => {
      const paragraph = document.createElement("p");
      appendGlossaryText(paragraph, text, topic);
      scope.append(paragraph);
    });
    const sources = document.createElement("p");
    const source = document.createElement("a");
    source.href = "https://www.kioxia.com/en-jp/rd/technology/topics/topics-77.html";
    source.textContent = language === "ja" ? "KIOXIAのOCTRAM技術解説（2025年2月13日）" : "KIOXIA’s OCTRAM technical note (February 13, 2025)";
    sources.append(source, document.createTextNode(" · "));
    const history = document.createElement("a");
    history.href = "https://github.com/HPCI-CFSP/OpenFS/pull/109";
    history.textContent = language === "ja" ? "元の公開記録" : "Original publication record";
    sources.append(history);
    scope.append(sources);
    root.append(scope);
  }

  function renderStructuredDecisionSection(root, profileSection, actorMap, topic, unit) {
    const section = document.createElement("section");
    section.className = "structured-unit-section decision-technology-section";
    section.id = profileSection.section_id;
    const title = document.createElement("h4");
    appendGlossaryText(title, localized(profileSection, "title"), topic);
    const summary = document.createElement("p");
    summary.className = "decision-section-summary";
    appendGlossaryText(summary, localized(profileSection, "summary"), topic);
    const list = document.createElement("div");
    list.className = "decision-item-list";
    profileSection.items.forEach((item) => list.appendChild(renderTechnologyItem(item, actorMap, topic)));
    const redundantTitle = localized(profileSection, "title") === localized(unit, "title") ||
      (profileSection.items.length === 1 && localized(profileSection, "title") === localized(profileSection.items[0], "name"));
    if (!redundantTitle) section.append(title);
    section.append(summary);
    if (profileSection.section_id === "TDS-NVM26-DEVICES") renderMemoryEvidenceScope(section, topic);
    section.append(list);
    root.appendChild(section);
  }

  function researchUnitLabel(topic, unit) {
    const index = topic.research_units.findIndex((entry) => entry.unit_id === unit.unit_id) + 1;
    return `[${tr("researchUnit")}${index}] ${localized(unit, "title")}`;
  }

  function renderUnitFindingIndex(root, items) {
    const wrap = document.createElement("div");
    wrap.className = "unit-finding-index";
    const table = document.createElement("table");
    const caption = document.createElement("caption");
    caption.textContent = language === "ja" ? "調査対象と詳細" : "Research subjects and details";
    const head = document.createElement("thead");
    const heading = document.createElement("tr");
    (language === "ja" ? ["技術・論点", "実用化・研究開発の状況"] : ["Technology or question", "Adoption / research stage"]).forEach((text) => {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = text;
      heading.append(th);
    });
    head.append(heading);
    const body = document.createElement("tbody");
    const stages = {current: "stageCurrentBadge", "near-term": "stageNearTermBadge", research: "stageResearchBadge", contested: "stageContestedBadge"};
    items.forEach((item) => {
      const row = document.createElement("tr");
      const name = document.createElement("th");
      name.scope = "row";
      const link = document.createElement("a");
      link.href = `#${item.item_id}`;
      link.textContent = localized(item, "name");
      link.addEventListener("click", (event) => {
        event.preventDefault();
        document.getElementById(item.item_id)?.scrollIntoView({block: "start"});
      });
      name.append(link);
      const stage = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `comparison-stage-badge comparison-stage-${item.stage}`;
      badge.textContent = tr(stages[item.stage]);
      stage.append(badge);
      row.append(name, stage);
      body.append(row);
    });
    table.append(caption, head, body);
    wrap.append(table);
    root.append(wrap);
  }

  function renderResearchUnitComponent(root, component, topic, profile, actorMap) {
    const unit = topic.research_units.find((entry) => entry.unit_id === component.unit_id);
    if (!unit) return;
    const profileSections = component.section_ids
      .map((sectionId) => profile.sections.find((section) => section.section_id === sectionId))
      .filter(Boolean);
    const profileItems = profileSections.flatMap((section) => section.items);
    const section = document.createElement("section");
    section.className = "structured-research-unit";
    section.id = `catalog-unit-${unit.unit_id}`;
    const header = document.createElement("header");
    header.className = "structured-research-unit-header";
    const heading = document.createElement("h3");
    heading.textContent = researchUnitLabel(topic, unit);
    const status = document.createElement("span");
    status.className = "research-unit-status";
    status.textContent = tr(statusKeys[unit.status]);
    const question = document.createElement("p");
    appendGlossaryText(question, localized(unit, "question"), topic);
    header.append(heading, status, question);
    section.appendChild(header);
    renderUnitFindingIndex(section, profileItems);
    renderTopicComparisons(section, topic, profile, {
      comparisonRefs: component.comparison_refs,
      embedded: true,
      instanceId: component.component_id,
      profileItems,
      termItemRefs: component.term_item_refs
    });
    if (profileSections.length) {
      profileSections.forEach((profileSection) => renderStructuredDecisionSection(section, profileSection, actorMap, topic, unit));
    }
    renderRoadmapReferences(section, component.roadmap_ids, true);
    root.appendChild(section);
  }

  function renderStructuredTopicLayout(root, topic, profile, summaries) {
    const actorMap = decisionActorMap();
    profile.page_layout.components.forEach((component) => {
      switch (component.type) {
        case "topic-overview": renderTopicOverview(root, profile, topic); break;
        case "research-unit-index": renderTopicScope(root, topic, {numbered: true}); break;
        case "topic-comparisons": renderTopicComparisons(root, topic, profile); break;
        case "research-unit": renderResearchUnitComponent(root, component, topic, profile, actorMap); break;
        case "decision-dimensions": renderDecisionDimensions(root, profile, topic); break;
        case "related-surfaces": renderRelatedSurfaces(root, profile); break;
        case "coverage-gaps": renderCoverageGaps(root, profile); break;
        case "research-history": renderResearchHistory(root, summaries, component.open_by_default === true); break;
        case "related-topics": renderRelatedTopics(root, topic); break;
        default: break;
      }
    });
  }

  function renderTopicDetail() {
    if (!activeTopicId) return;
    const topic = data.topics.find((item) => item.topic_id === activeTopicId);
    if (!topic) {
      renderTopicAlias();
      return;
    }
    setText("topic-dialog-id", topic.catalog_code);
    setText("topic-dialog-title", language === "ja" ? topic.title_ja : topic.title_en);
    setText("topic-dialog-meta", `${tr("topicDetailMeta")} / ${categoryLabel(topic.catalog_category_id)} / ${tr("canonicalTopicId")}: ${topic.topic_id}`);
    window.OpenFSFeedback.mount("topic-feedback", {kind: "topic", id: topic.topic_id, title: localized(topic, "title"), path: `?topic=${encodeURIComponent(topic.topic_id)}`});
    const root = document.getElementById("topic-dialog-content");
    root.replaceChildren();
    const summaries = summariesForTopic(topic.topic_id);
    const profile = decisionProfileForTopic(topic.topic_id);
    renderTopicVerification(root, topic);
    if (topic.topic_id === "CROSS-19") {
      const entry = document.createElement("section");
      entry.className = "planner-publication-entry operational-catalog-entry";
      const body = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = language === "ja" ? "ソフトウェア利用調査の公開結果" : "Published software usage survey";
      const lead = document.createElement("p");
      lead.textContent = language === "ja" ? "データ範囲、ソフトウェア、アプリケーション、性能、施設条件、次期システム要件の6章を表示します。" : "Open the six sections covering data scope, software, applications, performance, infrastructure, and future-system requirements.";
      body.append(title, lead);
      const link = document.createElement("a");
      link.href = `analytics/operational-workloads/?lang=${language}`;
      link.textContent = language === "ja" ? "分析結果を開く" : "Open analysis";
      entry.append(body, link);
      root.append(entry);
    }
    if (!summaries.length && !profile && topic.topic_id !== "CROSS-19") {
      const empty = document.createElement("div");
      empty.className = "dialog-empty";
      const title = document.createElement("strong");
      title.textContent = tr("noSummaryTitle");
      const body = document.createElement("p");
      body.textContent = tr("noSummaryText");
      empty.append(title, body);
      root.appendChild(empty);
    }
    if (profile?.page_layout) {
      renderStructuredTopicLayout(root, topic, profile, summaries);
      return;
    }
    renderTopicScope(root, topic);
    if (profile) {
      renderTopicOverview(root, profile, topic);
      const actorMap = decisionActorMap();
      renderDecisionDimensions(root, profile, topic);
      renderDecisionSections(root, profile, actorMap, topic);
      renderRelatedSurfaces(root, profile);
      renderCoverageGaps(root, profile);
    }
    renderTopicComparisons(root, topic, profile);
    if (topic.related_roadmaps.length) {
      const section = document.createElement("section");
      section.className = "topic-related-roadmaps";
      const heading = document.createElement("h3");
      heading.textContent = tr("relatedRoadmaps");
      const list = document.createElement("ul");
      list.className = "related-roadmap-list";
      topic.related_roadmaps.forEach((roadmap) => {
        const item = document.createElement("li");
        const title = language === "ja" ? roadmap.title_ja : roadmap.title_en;
        if (roadmap.path) {
          const link = document.createElement("a");
          link.href = `${roadmap.path}?v=${encodeURIComponent(data.site.commit_sha)}`;
          link.textContent = title;
          item.appendChild(link);
        } else {
          const label = document.createElement("span");
          label.textContent = title;
          const status = document.createElement("small");
          status.className = "roadmap-planned-label";
          status.textContent = tr("roadmapPlanned");
          item.append(label, status);
        }
        list.appendChild(item);
      });
      section.append(heading, list);
      root.appendChild(section);
    }
    renderResearchHistory(root, summaries, !profile);
    renderRelatedTopics(root, topic);
  }

  function focusTopicSection(sectionId) {
    if (!sectionId) return;
    const content = document.getElementById("topic-dialog-content");
    const target = document.getElementById(`topic-section-${sectionId}`) || document.getElementById(sectionId);
    if (!target || !content.contains(target) || target === content) return;
    if (String(target.tagName).toLowerCase() === "details") target.open = true;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.scrollIntoView({block: "start"});
    target.focus({preventScroll: true});
  }

  function openTopicDetail(topicId, sectionId = null) {
    const current = data.topics.find((topic) => topic.topic_id === topicId || topic.catalog_code === topicId);
    const alias = (data.catalog_aliases || []).find((item) => item.topic_id === topicId || item.legacy_code === topicId);
    if (!current && !alias) return;
    topicId = current ? current.topic_id : topicId;
    activeTopicId = topicId;
    activeTopicSection = sectionId;
    const url = new URL(window.location.href);
    url.searchParams.set("topic", topicId);
    if (sectionId) url.searchParams.set("section", sectionId);
    else url.searchParams.delete("section");
    window.history.replaceState(null, "", url);
    renderTopicDetail();
    const dialog = document.getElementById("topic-dialog");
    if (!dialog.open) dialog.showModal();
    focusTopicSection(sectionId);
  }

  function topicLinks(ids) {
    const list = document.createElement("ul");
    list.className = "related-roadmap-list";
    ids.forEach((id) => {
      const topic = data.topics.find((item) => item.topic_id === id);
      if (!topic) return;
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `?topic=${encodeURIComponent(id)}&lang=${language}#catalog`;
      link.textContent = `${topic.catalog_code}: ${localized(topic, "title")}`;
      link.addEventListener("click", (event) => { event.preventDefault(); openTopicDetail(id); });
      item.appendChild(link);
      list.appendChild(item);
    });
    return list;
  }

  function renderTopicAlias() {
    const alias = (data.catalog_aliases || []).find((item) => item.topic_id === activeTopicId || item.legacy_code === activeTopicId);
    if (!alias) return;
    setText("topic-dialog-id", alias.legacy_code || alias.topic_id);
    setText("topic-dialog-title", localized(alias, "title"));
    setText("topic-dialog-meta", tr("movedTopic"));
    document.getElementById("topic-feedback").replaceChildren();
    const root = document.getElementById("topic-dialog-content");
    root.replaceChildren();
    const note = document.createElement("p");
    note.textContent = tr("movedTopicNote");
    root.append(note, topicLinks(alias.target_topic_ids));
    if (alias.output_path) {
      const link = document.createElement("a");
      link.href = alias.output_path;
      link.textContent = tr("relatedOutput");
      if (alias.output_path.startsWith("#")) link.addEventListener("click", () => document.getElementById("topic-dialog").close());
      root.appendChild(link);
    }
  }

  function renderTopicScope(root, topic, options = {}) {
    const {numbered = false} = options;
    if (!topic.summary_ja && !topic.research_units?.length) return;
    const section = document.createElement("section");
    section.className = `topic-scope${numbered ? " structured-unit-index" : ""}`;
    const heading = document.createElement("h3");
    heading.textContent = tr("scopeTitle");
    const summary = document.createElement("p");
    appendGlossaryText(summary, localized(topic, "summary"), topic);
    const list = document.createElement("ul");
    list.className = "research-unit-list";
    (topic.research_units || []).forEach((unit) => {
      const item = document.createElement("li");
      const title = numbered ? document.createElement("a") : document.createElement("strong");
      if (numbered) {
        title.href = `#catalog-unit-${unit.unit_id}`;
        title.textContent = researchUnitLabel(topic, unit);
        title.addEventListener("click", (event) => {
          event.preventDefault();
          document.getElementById(`catalog-unit-${unit.unit_id}`)?.scrollIntoView({block: "start"});
        });
      } else {
        appendGlossaryText(title, localized(unit, "title"), topic);
      }
      const status = document.createElement("span");
      status.className = "research-unit-status";
      status.textContent = tr(statusKeys[unit.status]);
      const question = document.createElement("p");
      appendGlossaryText(question, localized(unit, "question"), topic);
      item.append(title, status, question);
      if (!numbered && unit.latest_update_id) {
        const provenance = document.createElement("a");
        provenance.href = "knowledge/public/topic-decision-support.json";
        provenance.textContent = language === "ja" ? "暫定調査の根拠・履歴" : "Provisional research provenance";
        item.appendChild(provenance);
      }
      if (!numbered) unit.evidence_section_ids.forEach((id, index) => {
        const link = document.createElement("a");
        link.href = `#${id}`;
        link.textContent = `${tr("evidenceSections")} ${index + 1}`;
        link.addEventListener("click", (event) => {
          event.preventDefault();
          document.getElementById(id)?.scrollIntoView({block: "start"});
        });
        item.appendChild(link);
      });
      list.appendChild(item);
    });
    section.appendChild(heading);
    if (!topic.research_units?.length) section.appendChild(summary);
    section.appendChild(list);
    root.appendChild(section);
  }

  function findRoadmapMilestone(milestoneId) {
    const roadmap = data.memory_roadmap;
    if (!roadmap) return null;
    for (const lane of roadmap.lanes) {
      const milestone = lane.milestones.find((item) => item.milestone_id === milestoneId);
      if (milestone) {
        const technology = roadmap.technologies.find(
          (item) => item.technology_id === lane.technology_id
        );
        return {technology, lane, milestone};
      }
    }
    return null;
  }

  function renderRoadmapDialog() {
    if (!activeRoadmapMilestoneId) return;
    const match = findRoadmapMilestone(activeRoadmapMilestoneId);
    if (!match) return;
    const {technology, lane, milestone} = match;
    setText("roadmap-dialog-id", milestone.milestone_id);
    setText("roadmap-dialog-title", localized(milestone, "label"));
    setText(
      "roadmap-dialog-meta",
      `${localized(technology, "name")} / ${lane.vendor} / ${milestone.year || tr("undatedColumn")}`
    );
    const root = document.getElementById("roadmap-dialog-content");
    root.replaceChildren();
    const section = document.createElement("section");
    section.className = "roadmap-milestone-detail";
    const status = document.createElement("span");
    status.className = `summary-status maturity-${milestone.maturity}`;
    status.textContent = tr(maturityKeys[milestone.maturity]);
    const title = document.createElement("h3");
    title.textContent = tr("milestoneDetail");
    const detail = document.createElement("p");
    detail.textContent = localized(milestone, "detail");
    const meta = document.createElement("dl");
    meta.className = "research-meta roadmap-dialog-meta-list";
    appendMetaItem(meta, tr("technologyColumn"), localized(technology, "name"));
    appendMetaItem(meta, tr("vendorColumn"), `${lane.vendor} / ${localized(lane, "scope")}`);
    appendMetaItem(meta, tr("timingBasis"), tr(timingBasisKeys[milestone.timing_basis]));
    appendMetaItem(meta, tr("asOf"), data.memory_roadmap.as_of);
    const sourcesTitle = document.createElement("h4");
    sourcesTitle.textContent = tr("publicSources");
    const sources = document.createElement("ul");
    sources.className = "source-list roadmap-dialog-source-list";
    appendSourceList(sources, milestone.source_ids);
    section.append(status, title, detail, meta, sourcesTitle, sources);
    root.appendChild(section);
  }

  function openRoadmapMilestone(milestoneId) {
    activeRoadmapMilestoneId = milestoneId;
    const dialog = document.getElementById("roadmap-dialog");
    if (!dialog.open) dialog.showModal();
  }

  function renderScenarios() {
    const root = document.getElementById("scenario-list");
    if (!root) return;
    root.replaceChildren();
    data.scenarios.forEach((scenario) => {
      const item = document.createElement("article");
      item.className = "scenario-item";
      const title = document.createElement("h3");
      const link = document.createElement("a");
      link.href = `${scenario.path}?v=${encodeURIComponent(data.site.commit_sha)}`;
      link.textContent = `${scenario.scenario_id} | ${language === "ja" ? scenario.title_ja : scenario.title_en}`;
      title.appendChild(link);
      const objective = document.createElement("p");
      objective.textContent = language === "ja" ? scenario.objective : scenario.objective_en;
      const meta = document.createElement("p");
      meta.className = "scenario-card-meta";
      meta.textContent = `${scenario.planning_horizon} · ${statusLabel(scenario.research_status)} · ${tr("consensusStatus")}: ${statusLabel(scenario.consensus_status)}`;
      item.append(title, objective, meta);
      root.appendChild(item);
    });
    document.getElementById("scenario-empty").hidden = data.scenarios.length !== 0;
  }

  function renderReports() {
    const root = document.getElementById("report-list");
    if (!root) return;
    root.replaceChildren();
    data.reports.forEach((report) => {
      const item = document.createElement("article");
      item.className = "report-item";
      const title = document.createElement("h3");
      const link = document.createElement("a");
      link.href = report.download_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = language === "ja" ? report.title : report.title_en;
      title.appendChild(link);
      const summary = document.createElement("p");
      summary.textContent = language === "ja" ? report.summary : report.summary_en;
      const meta = document.createElement("p");
      meta.textContent = `${report.report_id} / ${report.as_of} / ${report.status}`;
      item.append(title, summary, meta);
      root.appendChild(item);
    });
    document.getElementById("report-empty").hidden = data.reports.length !== 0;
  }

  function render() {
    applyStaticCopy();
    renderSummary();
    renderTopicCategoryFilter();
    renderTopics();
    renderRoadmapHome();
    renderScenarios();
    renderReports();
    renderTopicDetail();
    renderRoadmapDialog();
  }

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      language = button.dataset.language;
      rememberLanguage(language);
      render();
      focusTopicSection(activeTopicSection);
    });
  });
  document.getElementById("topic-search").addEventListener("input", renderTopics);
  document.getElementById("topic-dialog-close").addEventListener("click", () => {
    document.getElementById("topic-dialog").close();
  });
  document.getElementById("topic-dialog").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  });
  document.getElementById("topic-dialog").addEventListener("close", () => {
    activeTopicId = null;
    activeTopicSection = null;
    const url = new URL(window.location.href);
    url.searchParams.delete("topic");
    url.searchParams.delete("section");
    window.history.replaceState(null, "", url);
  });
  render();
  const initialParams = new URLSearchParams(window.location.search);
  const initialTopicId = initialParams.get("topic");
  const initialTopicSection = initialParams.get("section");
  if (initialTopicId) openTopicDetail(initialTopicId, initialTopicSection);
})();
