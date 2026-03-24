const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  // ジャンルデータの作成
  const genresCount = await prisma.genre.count();
  if (genresCount === 0) {
    await prisma.genre.createMany({
      data: [
        { name: "仕事" },
        { name: "プライベート" },
        { name: "勉強" },
      ],
    });
  }

  // タスクデータの作成
  const tasksCount = await prisma.task.count();
  if (tasksCount === 0) {
    await prisma.task.createMany({
      data: [
        {
          name: "企画書の作成",
          explanation: "新規プロジェクトの企画書を作成する",
          deadlineDate: new Date("2026-04-01"),
          status: 0,
          genreId: 1,
        },
        {
          name: "定例ミーティング準備",
          explanation: "週次ミーティングの資料を準備する",
          deadlineDate: new Date("2026-04-03"),
          status: 1,
          genreId: 1,
        },
        {
          name: "コードレビュー",
          explanation: "チームメンバーのプルリクエストをレビューする",
          deadlineDate: new Date("2026-04-05"),
          status: 0,
          genreId: 1,
        },
        {
          name: "請求書の確認",
          explanation: "今月分の請求書を確認して承認する",
          deadlineDate: new Date("2026-04-07"),
          status: 1,
          genreId: 1,
        },
        {
          name: "部屋の掃除",
          explanation: "リビングとキッチンを掃除する",
          deadlineDate: new Date("2026-04-02"),
          status: 0,
          genreId: 2,
        },
        {
          name: "買い物リスト作成",
          explanation: "今週の食材をリストアップする",
          deadlineDate: new Date("2026-04-04"),
          status: 1,
          genreId: 2,
        },
        {
          name: "友人との食事",
          explanation: "土曜日にレストランを予約する",
          deadlineDate: new Date("2026-04-06"),
          status: 0,
          genreId: 2,
        },
        {
          name: "TypeScript学習",
          explanation: "TypeScriptの型システムについて学習する",
          deadlineDate: new Date("2026-04-08"),
          status: 0,
          genreId: 3,
        },
        {
          name: "React公式チュートリアル",
          explanation: "React公式サイトのチュートリアルを完了する",
          deadlineDate: new Date("2026-04-10"),
          status: 1,
          genreId: 3,
        },
        {
          name: "データベース設計の復習",
          explanation: "正規化とER図の書き方を復習する",
          deadlineDate: new Date("2026-04-12"),
          status: 0,
          genreId: 3,
        },
      ],
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
