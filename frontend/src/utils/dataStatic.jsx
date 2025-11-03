import { v } from "../styles";
import {
    AiOutlineHome,
    AiOutlineSetting,
} from "react-icons/ai";

export const DropDownUser = [
    {
        text: "Mi perfil",
        icono: <v.iconoUser/>,
        tipo: "my-profile",
    },
    {
        text: "Configuracion",
        icono: <v.iconoSettings/>,
        tipo: "configuration",
    },
    {
        text: "Cerrar sesión",
        icono: <v.iconoCerrarSesion/>,
        tipo: "logout",
    },
];



//data SIDEBAR
export const LinksArray = [
    {
        label: "Home",
        icon: "noto-v1:house",
        to: "/",
    },
    {
        label: "VENDER",
        icon: "flat-color-icons:shop",
        to: "/pos",
    },
    {
        label: "Kardex",
        icon: "flat-ui:box",
        to: "/kardex",
    },
    {
        label: "Reportes",
        icon: "flat-ui:graph",
        to: "/reportes",
    },

];
export const SecondaryLinksArray = [

    {
        label: "Configuración",
        icon:"icon-park:setting-two",
        to: "/configurar",
        color:"#CE82FF"
    },



];
//temas
export const ThemesData = [
    {
        icono: "🌞",
        descripcion: "light",

    },
    {
        icono: "🌚",
        descripcion: "dark",

    },
];

//data configuración
export const DataModulosConfiguration =[
    {
        title:"Productos",
        subtitle:"registra tus productos",
        icono:"https://i.ibb.co/85zJ6yG/caja-del-paquete.png",
        link:"/configurar/productos",

    },
    {
        title:"Personal",
        subtitle:"ten el control de tu personal",
        icono:"https://i.ibb.co/5vgZ0fX/hombre.png",
        link:"/configurar/usuarios",

    },

    {
        title:"Tu empresa",
        subtitle:"configura tus opciones básicas",
        icono:"https://i.ibb.co/x7mHPgm/administracion-de-empresas.png",
        link:"/configurar/empresa",

    },
    {
        title:"Categoria de productos",
        subtitle:"asigna categorias a tus productos",
        icono:"https://i.ibb.co/VYbMRLZ/categoria.png",
        link:"/configurar/categorias",

    },
    {
        title:"Marca de productos",
        subtitle:"gestiona tus marcas",
        icono:"https://i.ibb.co/1qsbCRb/piensa-fuera-de-la-caja.png",
        link:"/configurar/marca",

    },

]
//tipo usuario
export const TypeUserData = [
    {
        descripcion: "empleado",
        icono: "🪖",
    },
    {
        descripcion: "administrador",
        icono: "👑",
    },
];
//tipodoc
export const TypeDocData = [
    {
        descripcion: "Dni",
        icono: "🪖",
    },
    {
        descripcion: "Libreta electoral",
        icono: "👑",
    },
    {
        descripcion: "Otros",
        icono: "👑",
    },
];