export interface Proyecto {
    id: string;
    titulo: string;
    descripcion: string;
    tecnologias: string[];
    imagen: string;
    repoUrl?: string;
}