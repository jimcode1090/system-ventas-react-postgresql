import styled from "styled-components";
import {Title, Line, Button, Footer} from "../index.js";

import {InputText} from "../organisms";
import {v, Device} from "../../styles";
import {useAuthStore} from "../../store/AuthStore.jsx";

export function LoginTemplate() {
    const { loginGoogle } = useAuthStore()
    return (
        <Container>
            <div className='card'>
                <Title $paddingbottom="25px">
                    Ingresar al Sistema
                </Title>
                <form action="">
                    <InputText>
                        <input
                            className="form__field"
                            placeholder='Ingrese su correo electrónico'
                            type='text'
                        />
                    </InputText>
                    <InputText>
                        <input
                            className="form__field"
                            placeholder='Ingrese su contraseña'
                            type='password'
                        />
                    </InputText>
                    <Button
                        titulo="Ingresar"
                        bgcolor='#1cb0f6'
                        color='255,255,255'
                        width='100%'
                    />
                </form>
                <Line>
                    <span>O</span>
                </Line>
                <Button
                    titulo='Google'
                    bgcolor='#fff'
                    icono={<v.iconogoogle/>}
                    width='100%'
                    funcion={loginGoogle}
                />
            </div>
            <Footer />
        </Container>
    )
}

const Container = styled.div`
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    margin: 20px;
    flex-direction: column;
    .card {
        display: flex;
        flex-direction: column;
        justify-content: center;
        height: 100%;
        width: 100%;
        @media ${Device.tablet} {
            width: 400px;
        }
    }
`