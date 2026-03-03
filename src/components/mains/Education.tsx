import styled from "styled-components";

const StyledMain = styled.main`
    padding: 1% 2%;
    height: 110vh;
    background-color: #f2f8ff;
    width: 70%;

    @media screen and (max-width: 750px) {
        width: 100%;
        height: 100vh;
    }
`

const StyledH3 = styled.h3`
    text-align: center;
    margin: 2% 0;
    font: normal normal normal calc(2px + 1.85vw) "Gill Sans", Helvetica, Arial, sans-serif;
    color: cornflowerblue;
`

const StyledUnorderedList = styled.ul`
    list-style-type: disc; /* changes shape of bullet points :https://www.w3schools.com/cssref/pr_list-style-type.php*/
    margin: 1.5%;
`

const StyledListItem = styled.li`
    font-size: calc(2px + 1vw);
    color: #314052;

    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.3vw);
        color: #314052;
        line-height: 110%;
    }

    @media screen and (max-width: 750px) {
        font-size: calc(2px + 1.3vw);
        color: #314052;
        line-height: 140%;
    }
`

const StyledP = styled.p`
    font-size: calc(2px + 1.3vw);
    color: #314052;
    padding: 2%;

    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.4vw);
        color: #314052;
        padding: 2%;
        line-height: 170%;
    }

    @media screen and (max-width: 750px) {
        font-size: calc(2px + 1.4vw);
        color: #314052;
        padding: 2%;
        line-height: 250%;
    }
`

export default function Education(){
    return (
        <StyledMain>
            <title>Education | Resume</title>
            <StyledH3>Education</StyledH3>
            <StyledUnorderedList>
                <StyledListItem>
                    <StyledP>
                        <strong>Boston University</strong> (Boston, MA) - <em>Bachelor of Arts in Computer Science</em>
                        <br/>
                        September 2023 - May 2026 <br/><br/>
                        Coursework: <br/>
                        Algorithms, Full-Stack Development, Software Engineering, Intro to Databases, Web Applications,
                        Distributed Systems, AI, Programming Languages, Computer Systems, Probability, Linear Algebra,
                        Discrete Math
                    </StyledP>
                </StyledListItem>
                <StyledListItem>
                    <StyledP>
                        <strong>Worcester Polytechnic Institute</strong> (Worcester, MA) - <em>Bachelor of Science in
                        Computer Science</em> <br/>
                        September 2022 - May 2023 <br/><br/>
                        Coursework: <br/>
                        Object-Oriented Programming, System Programming Concepts, Statistics, Calculus 3, Multivariable
                        Calculus, Discrete Math, Algorithms
                    </StyledP>
                </StyledListItem>
                <StyledListItem>
                    <StyledP>
                        <strong>Boston Latin School</strong> (Boston, MA) - <em>High School Diploma</em> <br/>
                        September 2018 - May 2022
                    </StyledP>
                </StyledListItem>
            </StyledUnorderedList>
        </StyledMain>
    )
}