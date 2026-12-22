// Definir los tipos de datos
export type Category = "plans" | "movie" | "books" | "series" | "other";

export type ProposalStatus = "pending" | "completed";

export interface List {

    id: string;
    name: string;
    category: Category;
    createdAt: string;

}

export interface Proposal {

    id: string;
    listId: string;
    title: string;
    description: string;
    url: string;
    status: ProposalStatus;
    voteCount: number;
    createdAt: string;
}