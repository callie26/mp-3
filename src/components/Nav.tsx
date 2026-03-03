import {Link} from "react-router";
import styled from "styled-components";

const StyledNav=styled.nav`
    background-color: #b6d7fc;
    width: 30%;

    @media screen and (max-width: 750px) {
        width: 100%;
    }
`

const StyledUnorderedList=styled.ul`
    list-style: none;
    padding-left: 0;
    
    @media screen and (max-width: 750px) {
        display: flex;
        flex-direction: row;
    }
`

const StyledListItem=styled.li`
    width: 80%;
    background-color: aliceblue;
    padding: 5%;
    margin: 15% auto;
    text-align: center;

    @media screen and (max-width: 750px) {
        width: 18%;
        padding: 1%;
        margin: 1%;
    }
`

const StyledLink=styled(Link)`
    font-style: normal;
    font-variant: normal;
    font-weight: bold;
    font-size: calc(2px + 1.3vw);
    font-family: Verdana, Arial, sans-serif;
    color: #566b8c;
`

export default function Nav(){
    return (
        <StyledNav>
            <StyledUnorderedList>
                <StyledListItem> <StyledLink to="/">Home</StyledLink> </StyledListItem>
                <StyledListItem> <StyledLink to="/education.html">Education</StyledLink> </StyledListItem>
                <StyledListItem> <StyledLink to="/work-experience.html">Work Experience</StyledLink> </StyledListItem>
                <StyledListItem> <StyledLink to="/projects.html">Projects</StyledLink> </StyledListItem>
                <StyledListItem> <StyledLink to="/volunteer-experience.html">Volunteer Experience</StyledLink> </StyledListItem>
                <StyledListItem> <StyledLink to="/additional-skills.html">Additional Skills</StyledLink> </StyledListItem>
            </StyledUnorderedList>
        </StyledNav>
    );
}