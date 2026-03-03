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

const StyledImg = styled.img`
    display: block;
    margin: auto;
    padding-bottom: 2%;
    max-width: 40%;
`

const AboutMe=styled.p`
    font-size: calc(2px + 1vw);
    color: #314052;
    padding: 2%;

    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.4vw);
        color: #314052;
        padding: 2%;
        line-height: 100%;
    }

    @media screen and (max-width: 750px) {
        font-size: calc(2px + 1.4vw);
        color: #314052;
        padding: 2%;
        line-height: 150%;
    }
`

export default function Home(){
    return (
        <StyledMain>
            <title>Home | Resume</title>
            <StyledH3>Home</StyledH3>
            <StyledImg src="../../../public/callie.jpeg" alt="Picture of Callie"/>
            <AboutMe>
                    Hello, my name is Callie Liu! I am currently a full-time undergraduate senior at Boston University
                    pursuing a computer science degree. <br/><br/>

                    My interest in computer science began when I attended a girls-focused CS summer camp at BU as a
                    rising 9th grader.
                    At first, I didn't fully understand what CS could be, but being surrounded by women in tech fostered
                    a supportive community and help me see a field where representation matters.
                    Working on real coding projects and meeting women in the industry showed me how creative and
                    empowering CS can be.
                    This experience inspired me to continue the path of creativity, problem-solving, programming, and
                    developing that CS offers - especially at the core place my interest became a passion:
                    BU. <br/><br/>

                    Today I am interested in expanding my experience within the technology sector and working to help
                    develop and/or design software programs.
                    My previous experience at a technology and business focused internship helped me attain skills
                    needed to work in collaborative spaces and under pressure.
                    I have also attained knowledge coding in Python, Java, C/C++, Assembly, Go, and OCaml through my
                    education journey and I hope to continue to expand on this.
                    Feel free to reach me at liu.callie04@gmail.com with any questions, opportunities, etc. <br/><br/>

                    Welcome to my online resume!
                    Here you will find my <strong>educational</strong> and <strong>employment</strong> history as well
                    as other relevant information.
            </AboutMe>
        </StyledMain>
    )
}