export type Game = {
    id: string;
    titulo: string;
    plataforma: string;
    status: "JOGANDO" | "VOU_JOGAR" | "ZERADO";
};
