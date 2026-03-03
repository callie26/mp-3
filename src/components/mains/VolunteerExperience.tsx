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

export default function VolunteerExperience() {
    return (
        <StyledMain>
            <title>Volunteer Experience | Resume</title>
            <StyledH3>Volunteer Experience</StyledH3>
            <StyledUnorderedList>
                <StyledListItem>
                    <StyledP>
                        <strong>Castle Square Tenants Organization Square Roots</strong> (Boston, MA) <br/>
                        September 2024 - October 2025 <br/><br/>
                        Description: <br/>
                        Provide academic support and homework help to elementary and middle school students for 25
                        hours/semester.
                    </StyledP>
                </StyledListItem>
                <StyledListItem>
                    <StyledP>
                        <strong>Josiah Quincy Elementary School</strong> (Boston, MA) <br/>
                        February 2024 - March 2024 <br/><br/>
                        Description: <br/>
                        Assisted with early dismissals, phone calls, and front desk operations.
                    </StyledP>
                </StyledListItem>
                <StyledListItem>
                    <StyledP>
                        <strong>A Helping Elbow</strong> (Boston, MA) <br/>
                        June 2020 - August 2020 <br/><br/>
                        Description: <br/>
                        Provided personalized academic support to strengthen foundational skills and build confidence
                        for a rising fifth grader in English and Math for one hour each weekday.
                    </StyledP>
                </StyledListItem>
            </StyledUnorderedList>
        </StyledMain>
    )
}