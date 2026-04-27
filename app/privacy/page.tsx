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
            1. 取得・送信される情報
          </h2>
          <p className="mb-2">
            Lumière Tarot（以下「本サイト」）の「AI で個別の解釈を読む」機能をご利用いただく際、ユーザーが入力した
            <strong className="font-semibold">質問テキストおよび引かれたカード情報</strong>
            は、解釈生成のため OpenAI の API に送信されます。
          </p>
          <p>
            本サイトでは現在、ユーザー登録機能を提供しておらず、質問内容や鑑定結果を本サイトのサーバー上に保存することはありません。
            ただし、上記の通り解釈生成のために第三者（OpenAI）へ送信される点をご留意ください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            2. 第三者への提供（解釈生成・アクセス解析）
          </h2>
          <p className="mb-2">
            <strong className="font-semibold">OpenAI（米国 OpenAI, L.L.C.）</strong>:
            「AI で個別の解釈を読む」を実行された際、入力された質問とカード情報を OpenAI の API に送信し、生成結果を取得します。OpenAI 公式ポリシーによれば、API 経由で送信されたデータはモデルの学習には使用されず、不正利用検知のために最大 30 日間保持された後に削除されます。詳細は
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
          <p>
            <strong className="font-semibold">Google Analytics 4（Google LLC）</strong>:
            アクセス状況の把握およびサービス改善のため、Google Analytics を利用しています。Google Analytics は Cookie を使用してユーザーのアクセス情報を収集しますが、個人を特定する情報は含まれません。Google のデータ取扱いについては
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
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">3. Cookie について</h2>
          <p>
            本サイトは Google Analytics による解析のため Cookie を使用します。Cookie は端末を識別するための仕組みで、ユーザー個人を直接特定するものではありません。Cookie の利用を望まない場合は、ブラウザの設定で無効化することができます。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            4. 機微な情報の入力に関するお願い
          </h2>
          <p>
            質問テキストには、氏名・電話番号・メールアドレス・他者の個人情報など、機微な情報を入力しないでください。万一入力された場合でも、本サイトはこれを意図的に取得・保存しません。ただし第三者（OpenAI 等）の処理過程には含まれることをご承知おきください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            5. 18 歳未満のご利用について
          </h2>
          <p>
            本サイトは 18 歳未満の方のご利用を制限するものではありませんが、占いはあくまで娯楽目的であることをご理解の上、保護者の方のご同意のもとでご利用ください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            6. 本ポリシーの変更
          </h2>
          <p>
            運営者は、必要に応じて本ポリシーを変更することがあります。変更後の内容は本ページに掲載され、掲載時点から効力を生じるものとします。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            7. お問い合わせ
          </h2>
          <p>
            本ポリシーおよび本サイトに関するお問い合わせは、サイト運営者までご連絡ください（連絡先は今後本ページに掲載予定です）。
          </p>
        </section>

        <p className="text-xs text-lumiere-mute">
          最終更新日:{" "}
          <time dateTime="2026-04-27">2026-04-27</time>
        </p>
      </article>
    </div>
  );
}
