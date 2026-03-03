import styled from "styled-components";

const StyledHeader=styled.header`
    padding: 1%;
    background-color: cornflowerblue;
    color: white;
    font: normal small-caps normal calc(2px + 1.5vw) Tahoma, Helvetica, Arial, sans-serif;

    @media screen and (max-width: 750px) {
        text-align: center;
    }
`

export default function Header(){
    return (
        <StyledHeader>
            <h1>Callie Liu</h1>
            <p>My Online Resume</p>
        </StyledHeader>
    );
}