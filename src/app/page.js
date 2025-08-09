"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Header from "./components/Header";
import Aside from "./components/Aside";
import Card from "./components/Card";
export default function Home() {
  const [tab, setTab] = useState(null);
  const [filtre, setFiltre] = useState("");
  const params = useSearchParams();

  const REACT_CARDS = [
    {
      nom: "JSX",
      categorie: "composants",
      url: "https://react.dev/learn/writing-markup-with-jsx",
    },
    {
      nom: "useState",
      categorie: "hooks",
      url: "https://react.dev/reference/react/useState",
    },
    {
      nom: "useContext",
      categorie: "gestionnaire d'État",
      url: "https://react.dev/reference/react/useContext",
    },
    {
      nom: "Zustand",
      categorie: "gestionnaire d'État",
      url: "https://zustand-demo.pmnd.rs/",
    },
    {
      nom: "useEffect",
      categorie: "hooks",
      url: "https://react.dev/reference/react/useEffect",
    },
    {
      nom: "useReducer",
      categorie: "hooks",
      url: "https://react.dev/reference/react/useReducer",
    },
    {
      nom: "useRef",
      categorie: "hooks",
      url: "https://react.dev/reference/react/useRef",
    },
    {
      nom: "useMemo",
      categorie: "hooks",
      url: "https://react.dev/reference/react/useMemo",
    },
    {
      nom: "useCallback",
      categorie: "hooks",
      url: "https://react.dev/reference/react/useCallback",
    },
    {
      nom: "Fragment",
      categorie: "composants",
      url: "https://react.dev/reference/react/Fragment",
    },
    {
      nom: "Suspense",
      categorie: "composants",
      url: "https://react.dev/reference/react/Suspense",
    },
    {
      nom: "useImperativeHandle",
      categorie: "hooks",
      url: "https://react.dev/reference/react/useImperativeHandle",
    },
    {
      nom: "useLayoutEffect",
      categorie: "hooks",
      url: "https://react.dev/reference/react/useLayoutEffect",
    },
    {
      nom: "'utiliser le client'",
      categorie: "serveur",
      url: "https://react.dev/reference/react/use-client",
    },
    {
      nom: "'utiliser le serveur'",
      categorie: "serveur",
      url: "https://react.dev/reference/react/use-server",
    },
    {
      nom: "useDebugValue",
      categorie: "hooks",
      url: "https://react.dev/reference/react/useDebugValue",
    },
    {
      nom: "Hydratation",
      categorie: "serveur",
      url: "https://react.dev/reference/react/Hydration",
    },
    {
      nom: "Composants du serveur ",
      categorie: "serveur",
      url: "https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023#react-server-components",
    },
    {
      nom: " Actions du serveur ",
      categorie: "serveur",
      url: "https://react.dev/reference/react/use-server#server-actions-in-forms",
    },
    {
      nom: "Élever l'État ",
      categorie: "patterns",
      url: "https://www.freecodecamp.org/news/what-is-lifting-state-up-in-react/",
    },
    {
      nom: "Délégation des accessoires",
      categorie: "patterns",
      url: "https://www.dhiwise.com/post/why-event-delegation-is-important-in-react-applications",
    },
    {
      nom: "Accessoires",
      categorie: "composants",
      url: "https://react.dev/learn/passing-props-to-a-component",
    },
    {
      nom: "Accessoires pour enfants",
      categorie: "composants",
      url: "https://react.dev/reference/react/Children",
    },
    {
      nom: "Polymorphe",
      categorie: "patterns",
      url: "https://www.freecodecamp.org/news/build-strongly-typed-polymorphic-components-with-react-and-typescript/",
    },
    {
      nom: "Clés",
      categorie: "composants",
      url: "https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key",
    },
    {
      nom: " État dérivé ",
      categorie: "patterns",
      url: "https://reacttraining.com/blog/derived-state",
    },
    {
      nom: "HOC",
      categorie: "patterns",
      url: "https://www.freecodecamp.org/news/higher-order-components-in-react/",
    },
  ];

  useEffect(() => {
    const parametre = params.get("filter");

    if (parametre === "tous") {
      setTab(REACT_CARDS);
    } else if (parametre) {
      setFiltre(parametre);
      const tableau = REACT_CARDS.filter(
        (element) => element.categorie === parametre
      );
      setTab(tableau);
    } else {
      setTab(REACT_CARDS);
    }
  }, [params]);

  return (
    <div className="w-screen h-full">
      <Header titre={"ReactJourney"} />
      <div className="lg:inline-flex flex-row gap-2 justify-around my-3">
        <Aside />
        <div className="grid max-h-[550px] overflow-y-scroll items-center  grid-cols-1 gap-4 md:grid-cols-2 lg:flex flex-wrap p-3">
          {tab ? (
            tab.map((lesson) => (
              <Card
                key={lesson.nom}
                nom={lesson.nom}
                categorie={filtre === "tous" || !filtre ? lesson.categorie : ""}
                url={lesson.url || "#"}
              />
            ))
          ) : (
            <p>Aucune info n'a ete trouve!!! </p>
          )}
        </div>
      </div>
    </div>
  );
}
