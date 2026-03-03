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

const StyledTable= styled.table`
    font-size: calc(2px + 1.3vw);
    color: #314052;
    display: block;
    margin: 5% 0;

    @media screen and (max-width: 1000px) {
        font-size: calc(2px + 1.4vw);
        color: #314052;
        line-height: 300%;
    }

    @media screen and (max-width: 750px) {
        font-size: calc(2px + 1.4vw);
        color: #314052;
        line-height: 500%;
    }
`

const StyledTd = styled.td`
    padding: 7%;
`

export default function AdditionalSkills(){
    return (
        <StyledMain>
            <title>Additional Skills | Resume</title>
            <StyledH3>Additional Skills</StyledH3>
            <StyledTable>
                <tbody>
                    <tr>
                        <th>Soft Skills: </th>
                        <StyledTd>Time Management, Collaborative, Detail-Oriented, Problem-Solving</StyledTd>
                    </tr>
                </tbody>
                <tbody>
                    <tr>
                        <th>Technical Skills: </th>
                        <StyledTd>Python, Java, Golang, SQL, XML,  HTML/CSS, C/C++, Assembly, Git, Data Structures and Algorithms, MapReduce, Raft, Google File System, Dynamo, Spanner, 2PC/3PC</StyledTd>
                    </tr>
                </tbody>
                <tbody>
                    <tr>
                        <th>Languages: </th>
                        <StyledTd>English, Cantonese Chinese, Mandarin Chinese, Conversational knowledge of French</StyledTd>
                    </tr>
                </tbody>
            </StyledTable>
        </StyledMain>
    )
}