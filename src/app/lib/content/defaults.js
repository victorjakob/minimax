import {defaultLinks} from "./links";

// The site's content as it was before it became editable. The site shows these values
// for anything that has not been saved in the database yet, and whenever the database
// can't be reached, so the site never shows an empty page.

export const DEFAULT_CONTENT = {
  settings: {
    links: defaultLinks,
    buttons: {submit:"Senda", reset:"Senda önnur skilaboð", map:"Sýna kort"},
    email: "gunnar@minimax.is",
    phones: [
      { label: "Skrifstofa", number: "547 2210" },
      { label: "Bein lína Gunnars", number: "547 2211" },
      { label: "GSM", number: "897 2833" },
    ],
    address: {
      place: "Studio E8",
      street: "Engihjalli 8",
      postcode: "200",
      town: "Kópavogur",
    },
  },

  home: {
    hero: {
      title: "Bókhald á mannamáli.",
      description: "Við sjáum um bókhald og skattskil og ráðleggjum þér um reksturinn.",
      eyebrow: "Bókhaldsþjónusta / Kópavogur",
      image: {
        src: "/brand/minimax-symbol.svg", alt: "",
      },
    },
    services: {
      title: "Þjónustan okkar",
    },
    app: {
      title: "Bókhaldið í vasanum.",
      text: "Sendu okkur kvittanir beint úr símanum. Minni pappírsvinna og meiri tími fyrir reksturinn.",
    },
    appPage: {
      intro: "Sendu kvittanir beint til okkar hjá MiniMax og fylgstu með stöðunni í símanum.",
      guide: "Svona virkar appið",
      steps: [
        {title: "Taktu mynd", text: "Veldu „Skanna kvittun“ og náðu allri kvittuninni á mynd. Þú getur líka valið mynd úr símanum."},
        {title: "Sendu okkur kvittunina", text: "Gakktu úr skugga um að dagsetning, upphæð og nafn seljanda sjáist vel. Sendu svo myndina til okkar í appinu."},
        {title: "Fylgstu með stöðunni", text: "Undir „Kvittanirnar þínar“ sérðu hvað þú hefur sent inn. Veldu kvittun til að sjá stöðuna á henni."},
      ],
      faqTitle: "Algengar spurningar",
      faq: [
        {title: "Fyrir hverja er appið?", text: "Appið er fyrir viðskiptavini MiniMax. Ef þú vilt koma bókhaldinu til okkar skaltu hafa samband og við hjálpum þér að byrja."},
        {title: "Get ég sent inn mynd sem ég tók áður?", text: "Já, ýttu á „Velja úr myndasafni“ á heimaskjánum og veldu myndina af kvittuninni."},
        {title: "Hvað geri ég ef ég kemst ekki inn?", text: "Hafðu samband við okkur og segðu okkur hvað birtist á skjánum. Við aðstoðum þig við innskráninguna."},
      ],
    },
    whoWeAre: {
      title: "Þú ert í öruggum höndum hjá okkur",
      text: "Við höfum samanlagt margra áratuga reynslu af fjölbreyttum rekstri og höfum stýrt fjölmörgum félögum í margs konar starfsemi í gegnum árin. Við kappkostum að veita viðskiptavinum okkar faglega og áreiðanlega aðstoð í þeim fjölmörgu verkefnum sem snerta rekstur einyrkja og fyrirtækja.",
      image: { src: "/handshake.jpg", alt: "Handaband" },
    },
  },

  services: {
    hero: {
      title: "Við leysum þetta fyrir þig",
      text: "Við sjáum um daglegt bókhald, gerum upp skatta og hjálpum þér að lesa úr tölunum. Veldu þá þjónustu sem hentar þínum rekstri.",
    },
    // One list for both the home page (title + summary) and the services page
    // (photo + title + description).
    items: [
      {
        id: "bokhald",
        title: "Bókhald og reikningshald",
        summary:
          "Við bjóðum upp á heildstæða bókhaldsþjónustu fyrir fyrirtæki af öllum stærðum. Nákvæmni og fagmennska eru okkar aðalsmerki.",
        description:
          "Fagleg og nákvæm bókhaldsþjónusta fyrir fyrirtæki af öllum stærðum. Við sjáum um bókhaldið svo þú getir einbeitt þér að rekstrinum.",
        image: { src: "/book1.jpg", alt: "Bókhald og reikningshald" },
      },
      {
        id: "skattskil",
        title: "Skattskil",
        summary:
          "Tökum að okkur skattskil fyrirtækja og einstaklinga. Sjáum um að skila öllum nauðsynlegum skattframtölum og fylgiskjölum á réttum tíma.",
        description:
          "Tökum að okkur skattskil fyrirtækja og einstaklinga. Sjáum um að skila öllum nauðsynlegum skattframtölum og fylgiskjölum á réttum tíma.",
        image: { src: "/book3.jpg", alt: "Skattskil" },
      },
      {
        id: "skattaradgjof",
        title: "Ráðgjöf varðandi skattamál",
        summary:
          "Sérfræðingar okkar veita sérsniðna skattaráðgjöf fyrir einstaklinga og fyrirtæki. Við tryggjum að þú nýtir alla möguleika til skattahagræðingar og uppfyllir lagalegar skyldur án fyrirhafnar.",
        description:
          "Sérfræðiráðgjöf í skattamálum fyrir einstaklinga og fyrirtæki. Við hjálpum þér að hámarksnýta skattaumhverfið á löglegan hátt.",
        image: { src: "/book4.jpg", alt: "Ráðgjöf varðandi skattamál" },
      },
      {
        id: "fjarmalaradgjof",
        title: "Fjármálaráðgjöf og rekstrargreiningar",
        summary:
          "Við hjálpum þér að greina fjárhagsstöðu þíns fyrirtækis og veitum ráðgjöf um hvernig hægt er að bæta reksturinn.",
        description:
          "Ítarlegar rekstrargreiningar og fjármálaráðgjöf til að bæta arðsemi og rekstur fyrirtækja.",
        image: {
          src: "/book2.jpg",
          alt: "Fjármálaráðgjöf og rekstrargreiningar",
        },
      },
      {
        id: "lifeyrismal",
        title: "Ráðgjöf varðandi lífeyrismál",
        summary:
          "Fagleg ráðgjöf um lífeyrissjóði, sparnað og tryggingar til að tryggja fjárhagslegt öryggi þitt til framtíðar.",
        description:
          "Heildstæð ráðgjöf um lífeyrismál og framtíðartryggingar. Við hjálpum þér að skipuleggja fjárhagslega framtíð þína.",
        image: { src: "/book5.jpg", alt: "Ráðgjöf varðandi lífeyrismál" },
      },
      {
        id: "stjornukort",
        title: "Ráðningarráðgjöf út frá stjörnukortalestri",
        summary:
          "Einstök nálgun á ráðningar þar sem við notum stjörnukort til að finna fullkomna samsvörun starfsmanns og fyrirtækis.",
        description:
          "Einstök nálgun á ráðningar þar sem við notum stjörnukort til að finna fullkomna samsvörun starfsmanns og fyrirtækis.",
        image: {
          src: "/book6.jpg",
          alt: "Ráðningarráðgjöf út frá stjörnukortalestri",
        },
      },
    ],
  },

  about: {
    hero: {
      title: "Um okkur",
      text: "Frá árinu 2003 höfum við aðstoðað einyrkja og fyrirtæki við bókhald, skattskil og rekstur. Hér kynnist þú fólkinu á bak við MiniMax.",
      image: {
        src: "/e8-lounge.jpg",
        alt: "Setustofa og fundarherbergi í E8 við Engihjalla 8",
      },
    },
    intro: {
      title: "Okkar þekking er þín stoð",
      text: "Við höfum sjálf stýrt fyrirtækjum í ólíkum greinum. Sú reynsla nýtist þegar við förum yfir reksturinn með þér, allt frá daglegum útgjöldum til stærri ákvarðana.",
      subtitle: "Velkomin í fjölbreyttan hóp ánægðra viðskiptavina",
      image: { src: "/suits.jpg", alt: "Vinnuaðstaða á skrifstofu MiniMax" },
    },
    history: {
      title: "Fagleg þjónusta í fyrirrúmi",
      paragraphs: [
        "Félagið Minimax ehf var stofnað í febrúar 2003. Það hefur aðsetur í dag að Engihjalla 8, Kópavogi.",
        "Starfsmenn félagsins hafa mikla reynslu af hvers konar rekstri og hafa stýrt fjölmörgum félögum áður en þeir hófu störf hjá Minimax ehf. Sú reynsla auk kunnáttu og reynslu af bókhaldi, reikningshaldi og skattamálum hefur verið viðskiptavinum félagsins mikil stoð í þeirra rekstri.",
        "Viðskiptavinir félagsins eru í margs konar rekstri. Má þar til dæmis nefna smásölu og heildsölu, landbúnað, ferðaþjónustu, fasteignafélög, iðnfyrirtæki, listgreinar, heilbrigðisþjónustu, bygginga- og verktakaiðnaði, húsfélög og félagasamtök.",
      ],
      image: { src: "/meeting.jpg", alt: "Vinnuaðstaða á skrifstofu MiniMax" },
    },
    team: {
      title: "Við erum MiniMax",
      members: [
        {
          id: "gunnar",
          name: "Gunnar Bachmann",
          title: "Viðskiptafræðingur – Eigandi",
          image: { src: "/gunnar.jpeg", alt: "Gunnar Bachmann" },
        },
        {
          id: "thordur",
          name: "Þórður Bachmann",
          title: "Viðskiptafræðingur - Sérfræðingur",
          image: { src: "/thordur.jpeg", alt: "Þórður Bachmann" },
        },
        {
          id: "gisli",
          name: "Gísli Hrafn Gunnarsson",
          title: "Bókari - Stjörnuspekingur",
          image: { src: "/gisli.jpeg", alt: "Gísli Hrafn Gunnarsson" },
        },
        // No photo yet: the site shows his first letter until one is added.
        { id: "oli", name: "Óli", title: "Bókari", image: null },
      ],
    },
  },

  contact: {
    hero: {
      title: "Verið velkomin til okkar",
      text: "Hringdu, sendu okkur línu eða bókaðu tíma til að kíkja í kaffi í Kópavogi.",
    },
    form: {
      title: "Sendu okkur skilaboð",
      text: "Sendu okkur skilaboð eða hringdu ef þú hefur einhverjar spurningar. Þú getur líka kíkt í kaffibolla til okkar - við tökum alltaf vel á móti gestum. Hafðu samband og við finnum bestu lausnina fyrir þig.",
    },
    visit: {
      title: "Kíktu til okkar í kaffi",
      text: "Hringdu eða sendu okkur skilaboð áður en þú kemur",
    },
  },
};

export const CONTENT_KEYS = Object.keys(DEFAULT_CONTENT);
