import {Link} from "react-router";
import styled from "styled-components";

const StyledFooter = styled.footer`
    background-color: #566b8c;
    text-align: center;
    padding: 1%;
    color: white;
`

const StyledLink = styled(Link)`
    color: #b6d7fc;
`

export default function Footer(){
    return (
        <StyledFooter>
            <p>
                All Rights Reserved by Callie Liu <StyledLink to={``}>Credits</StyledLink> &copy;
            </p>
        </StyledFooter>
    );
}