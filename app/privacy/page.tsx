import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-7 px-6 py-12 text-sm leading-relaxed text-lumiere-ink/85">
      <header className="flex flex-col gap-2">
        <span className="lumiere-divider">Privacy</span>
        <h1 className="font-serif text-4xl text-lumiere-ink">プライバシーポリシー</h1>
      </header>

      <article className="flex flex-col gap-6 rounded-3xl border border-lumiere-lavender-100 bg-white p-8 shadow-card">
        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            1. 取得する情報
          </h2>
          <p className="mb-2">
            Lumière Tarot（以下「本サイト」）は、サービス提供のため以下の情報を取得・処理します。
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              ユーザーが入力した<strong className="font-semibold">質問テキスト</strong>と
              <strong className="font-semibold">引かれたカード情報</strong>
              （カード ID と正逆位置）
            </li>
            <li>
              「AI で個別の解釈を読む」機能で生成された
              <strong className="font-semibold">AI 解釈テキスト</strong>
            </li>
            <li>
              ご利用者の<strong className="font-semibold">IP アドレスのハッシュ値</strong>
              （生 IP は保存せず、サーバー側でのみ計算するハッシュのみ保存）と
              <strong className="font-semibold">User-Agent 文字列</strong>
              （ブラウザ識別情報、最大 500 文字まで）
            </li>
            <li>
              Google Analytics 4 が収集する Cookie ベースのアクセス情報
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            2. 利用目的
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>AI による個別解釈の生成（OpenAI API への送信）</li>
            <li>
              引いた結果を共有可能な URL（
              <code className="rounded bg-lumiere-pink-50 px-1.5 py-0.5 text-[0.8rem] text-lumiere-purple-700">
                /r/[ID]
              </code>
              ）として表示するため、結果を本サイトのデータベースに保存
            </li>
            <li>
              不正利用の検知・防止、過剰なアクセスに対するレート制限の実施
            </li>
            <li>サービスの利用状況の把握、品質改善</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            3. 第三者への提供
          </h2>
          <p className="mb-2">
            本サイトは以下の外部サービスを利用しており、上記情報の一部が処理過程で送信されます。
          </p>

          <p className="mb-2">
            <strong className="font-semibold">OpenAI</strong>:
            「AI で個別の解釈を読む」を実行された際、入力された質問とカード情報を OpenAI 互換 API に送信し、生成結果を取得します。OpenAI 公式ポリシーによれば、API 経由で送信されたデータはモデルの学習には使用されず、不正利用検知のために最大 30 日間保持された後に削除されます。詳細は
            {" "}
            <a
              href="https://openai.com/policies/api-data-usage-policies/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lumiere-purple-700 underline"
            >
              OpenAI の API データ利用ポリシー
            </a>
            をご確認ください。
          </p>

          <p className="mb-2">
            <strong className="font-semibold">Supabase（米国 Supabase, Inc.）</strong>:
            引いた結果を共有 URL として表示するため、質問・カード情報・AI 解釈テキスト・IP ハッシュ・User-Agent を Supabase（PostgreSQL ベースのクラウドデータベース）に保存します。詳細は
            {" "}
            <a
              href="https://supabase.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lumiere-purple-700 underline"
            >
              Supabase プライバシーポリシー
            </a>
            をご参照ください。
          </p>

          <p className="mb-2">
            <strong className="font-semibold">Google Analytics 4（Google LLC）</strong>:
            アクセス状況の把握およびサービス改善のため Google Analytics を利用しています。Cookie を使用してアクセス情報を収集しますが、個人を直接特定する情報は含まれません。詳細は
            {" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lumiere-purple-700 underline"
            >
              Google プライバシーポリシー
            </a>
            をご参照ください。
          </p>

          <p>
            <strong className="font-semibold">Vercel（米国 Vercel Inc.）</strong>:
            本サイトのホスティング基盤として Vercel を利用しています。アクセスログには IP アドレス・User-Agent 等が含まれる場合があります。詳細は
            {" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lumiere-purple-700 underline"
            >
              Vercel プライバシーポリシー
            </a>
            をご参照ください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            4. 結果の共有 URL について
          </h2>
          <p className="mb-2">
            「AI で個別の解釈を読む」機能で生成された結果は、ランダムに生成された 10 文字の ID（例:
            <code className="mx-1 rounded bg-lumiere-pink-50 px-1.5 py-0.5 text-[0.8rem] text-lumiere-purple-700">
              /r/Ab2x9k4LpQ
            </code>
            ）を持つ URL で共有可能となります。この URL を知る方であれば、ログインなしで結果（質問テキスト・引かれたカード・AI 解釈）を閲覧できます。
          </p>
          <p>
            URL は推測困難な ID を用いていますが、<strong className="font-semibold">他者に URL を共有された場合、その方は内容を閲覧可能</strong>
            となります。氏名・連絡先・他者の個人情報など、機微な情報を質問に含めないようご注意ください。結果の削除をご希望の場合は「7. 削除・利用停止のご請求」をご参照ください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            5. Cookie について
          </h2>
          <p>
            本サイトは Google Analytics による解析のため Cookie を使用します。Cookie は端末を識別するための仕組みで、ユーザー個人を直接特定するものではありません。Cookie の利用を望まない場合は、ブラウザの設定で無効化することができます。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            6. 機微な情報の入力に関するお願い
          </h2>
          <p>
            質問テキストには、氏名・電話番号・メールアドレス・他者の個人情報など、機微な情報を入力しないでください。万一入力された場合でも、本サイトはこれを意図的に取得・公開しませんが、第三者（OpenAI・Supabase 等）の処理過程および共有 URL に含まれることをご承知おきください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            7. 削除・利用停止のご請求
          </h2>
          <p>
            ご自身の引いた結果（共有 URL）の削除をご希望の場合、対象の ID（URL の末尾）を添えて「11. お問い合わせ」までご連絡ください。本人確認のうえ、合理的な期間内に削除いたします。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            8. アクセス制限・不正利用の検知
          </h2>
          <p>
            本サイトでは、コスト保護および不正利用防止のため、IP アドレスのハッシュ値を用いたレート制限を実施しています。生の IP アドレスは保存せず、サーバーごとに固有の値（pepper）を加えた SHA-256 ハッシュのみを保存します。これによりログから個人を特定することは困難になりますが、同一の利用元からの過剰なアクセスは検知・制限されます。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            9. 18 歳未満のご利用について
          </h2>
          <p>
            本サイトは 18 歳未満の方のご利用を制限するものではありませんが、占いはあくまで娯楽目的であることをご理解の上、保護者の方のご同意のもとでご利用ください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            10. 本ポリシーの変更
          </h2>
          <p>
            運営者は、必要に応じて本ポリシーを変更することがあります。変更後の内容は本ページに掲載され、掲載時点から効力を生じるものとします。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            11. お問い合わせ
          </h2>
          <p>
            本ポリシーおよび本サイトに関するお問い合わせ、並びに前項の削除・利用停止のご請求は、サイト運営者までご連絡ください（連絡先は本ページに掲載予定です）。
          </p>
        </section>

        <p className="text-xs text-lumiere-mute">
          最終更新日:{" "}
          <time dateTime="2026-04-28">2026-04-28</time>
        </p>
      </article>
    </div>
  );
}
