import PageHero from "@/app/components/PageHero";
import { getContent } from "@/app/lib/content";

export const metadata = {
  title: "Persónuverndarstefna",
  description:
    "Hvernig MiniMax fer með persónuupplýsingar sem berast í gegnum vefinn, til dæmis í gegnum fyrirspurnarformið.",
  alternates: { canonical: "/personuvernd" },
};

export default async function Personuvernd() {
  const { email, address } = await getContent("settings");

  return (
    <main>
      <PageHero label="Persónuvernd" title="Persónuverndarstefna" />
      <div className="mx-auto w-[89%] max-w-3xl space-y-5 py-14 text-base leading-relaxed text-emerald-950/85 md:text-lg">
        <p>
          MiniMax virðir persónuvernd þeirra sem heimsækja vefinn minimax.is.
          Hér kemur fram hvaða upplýsingum er safnað, hvers vegna og hvernig
          farið er með þær, í samræmi við lög nr. 90/2018 um persónuvernd og
          vinnslu persónuupplýsinga.
        </p>

        <h2 className="border-t border-emerald-900/15 pt-7 text-2xl font-bold tracking-tight text-main">
          Fyrirspurnir
        </h2>
        <p>
          Þegar þú sendir okkur fyrirspurn í gegnum formið á vefnum fáum við
          nafn þitt, netfang, símanúmer, nafn fyrirtækis (ef þú gefur það upp)
          og skilaboðin. Upplýsingarnar eru eingöngu notaðar til að svara
          fyrirspurninni og veita þá þjónustu sem þú biður um. Þær eru sendar
          okkur í tölvupósti í gegnum þjónustuaðilann Resend og eru ekki seldar
          né afhentar öðrum.
        </p>

        <h2 className="border-t border-emerald-900/15 pt-7 text-2xl font-bold tracking-tight text-main">
          Vafrakökur og mælingar
        </h2>
        <p>
          Vefurinn notar ekki auglýsinga- eða rakningarkökur. Við notum
          Cloudflare Web Analytics til að telja heimsóknir. Sú mæling notar ekki
          vafrakökur og safnar ekki upplýsingum sem auðkenna þig.
        </p>
        <p>
          Kortið á síðunni Hafa samband er frá Google Maps og hleðst aðeins ef
          þú velur að birta það. Þá gilda skilmálar og persónuverndarstefna
          Google.
        </p>

        <h2 className="border-t border-emerald-900/15 pt-7 text-2xl font-bold tracking-tight text-main">
          Varðveisla
        </h2>
        <p>
          Fyrirspurnir eru varðveittar eins lengi og þörf er á til að sinna
          erindinu og samskiptum við þig, eða eins og lög krefjast.
        </p>

        <h2 className="border-t border-emerald-900/15 pt-7 text-2xl font-bold tracking-tight text-main">
          Réttindi þín
        </h2>
        <p>
          Þú átt rétt á að fá að vita hvaða upplýsingar við höfum um þig, fá þær
          leiðréttar eða þeim eytt. Sendu okkur línu á{" "}
          <a className="underline" href={`mailto:${email}`}>
            {email}
          </a>
          . Þú getur einnig leitað til Persónuverndar (personuvernd.is).
        </p>

        <h2 className="border-t border-emerald-900/15 pt-7 text-2xl font-bold tracking-tight text-main">
          Ábyrgðaraðili
        </h2>
        <p>
          MiniMax, {address.street}, {address.postcode} {address.town}. Netfang:{" "}
          {email}.
        </p>
      </div>
    </main>
  );
}
