// The site's content as it was before it became editable. The site shows these values
// for anything that has not been saved in the database yet, and whenever the database
// can't be reached, so the site never shows an empty page.

export const DEFAULT_CONTENT = {
  settings: {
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
      title: "Við erum sérfræðingar í bókhaldi",
      image: {
        src: "/office.jpg",
        alt: "Skrifstofa MiniMax í Studio E8, Kópavogi",
      },
    },
    services: {
      title: "Fagleg Þjónusta",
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
      text: "Starfsmenn félagsins hafa mikla reynslu af hvers konar reksti og hafa stýrt fjölmörgum félögum áður en þeir hófu störf hjá Minimax ehf. Sú reynsla auk kunnáttu og reynslu af bókhaldi, reikningshaldi og skattamálum hefur verið viðskiptavinum félagsins mikil stoð í þeirra rekstri.",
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
      text: "Við erum leiðandi fyrirtæki í bókhalds- og fjármálaþjónustu með áratuga reynslu og framúrskarandi þjónustu við viðskiptavini okkar.",
      image: {
        src: "/office1.jpg",
        alt: "Skrifstofa MiniMax í Studio E8, Kópavogi",
      },
    },
    intro: {
      title: "Okkar þekking er þín stoð",
      text: "Við höfum samanlagt margra áratuga reynslu af hvers konar reksti og stýrt fjölmörgum félögum í margskonar rekstri í gegnum árin. Við kappkostum við að veita viðskiptavinum okkar faglega aðstoð í þeim fjölmörgu verkefnum sem snerta rekstur einyrkja og fyrirtækja.",
      subtitle: "Velkomin í fjölbreyttan hóp ánægðra viðskiptavina",
      image: { src: "/suits.jpg", alt: "Vinnuaðstaða á skrifstofu MiniMax" },
    },
    history: {
      title: "Fagleg þjónusta í fyrirrúmi",
      paragraphs: [
        "Félagið Minimax ehf var stofnað í febrúar 2003. Það hefur aðsetur í dag að Engihjalla 8, Kópavogi. Starfsmenn félagsins eru þrír.",
        "Starfsmenn félagsins hafa mikla reynslu af hvers konar reksti og hafa stýrt fjölmörgum félögum áður en þeir hófu störf hjá Minimax ehf. Sú reynsla auk kunnáttu og reynslu af bókhaldi, reikningshaldi og skattamálum hefur verið viðskiptavinum félagsins mikil stoð í þeirra rekstri.",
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
      text: "Við erum ávallt tilbúin að aðstoða þig. Hvort sem þú hefur spurningar um þjónustu okkar eða vilt ræða þín málefni, þá erum við hér fyrir þig.",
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
