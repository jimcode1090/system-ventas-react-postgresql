import styled, {ThemeProvider} from "styled-components";
import {GlobalStyle, Device} from "./styles";
import {MyRoutes} from "./routes/routes.jsx";
import {Sidebar} from "./components/index.js";
import {useThemeStore} from "./store";
import {useState} from "react";

function App() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const {themeStyle} = useThemeStore();
    return (
        <ThemeProvider theme={themeStyle}>
            <Container className={ sidebarOpen ? "active" : ""}>
                <GlobalStyle/>
                <section className="content-sidebar">
                    <Sidebar
                        state={sidebarOpen}
                        setState={() => setSidebarOpen(!sidebarOpen)}
                    />
                </section>
                <section className="content-menu-burger">
                    MenuBurger
                </section>
                <section className="content-routes">
                    <MyRoutes/>
                </section>
            </Container>
        </ThemeProvider>
    )
}

const Container = styled.main`
    display: grid;
    grid-template-columns: 1fr;
    transition: 0.1s ease-in-out;
    color: ${({ theme }) => theme.text};
    .content-sidebar {
        display: none;
    }

    .content-menu-burger {
        position: absolute;
    }

    .content-routes {
        grid-column: 1;
        width: 100%;
    }

    @media ${Device.tablet} {
        grid-template-columns: 88px 1fr;
        &.active{
            grid-template-columns: 260px 1fr;
        }
        .content-sidebar {
            display: initial;
        }

        .content-menu-burger {
            display: none;
        }

        .content-routes {
            grid-column: 2;
        }
    }
`
export default App
