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

export default function WorkExperience() {
    return (
        <StyledMain>
            <title>Work Experience | Resume</title>
            <StyledH3>Work Experience</StyledH3>
            <StyledUnorderedList>
                <StyledListItem>
                    <strong>CVS Pharmacy</strong> (Boston, MA) - <em>Pharmacy Technician Trainee</em> <br/>
                    June 2025 - August 2025 <br/><br/>
                    Description:
                    <StyledUnorderedList>
                        <StyledListItem>Assist Pharmacists with accurate medication dispensing, prescription process, and customer
                            service at a retail pharmacy setting
                        </StyledListItem>
                        <StyledListItem>Help dispense up to 100 prescriptions per shift while maintaining accuracy</StyledListItem>
                        <StyledListItem>Provide customer service to 30–50 patients daily which includes answering questions and
                            processing transactions
                        </StyledListItem>
                    </StyledUnorderedList>
                </StyledListItem>
                <StyledListItem>
                    <strong>Trader Joes</strong> (Boston, MA) - <em>Crew Member</em> <br/>
                    June 2024 - August 2024 <br/><br/>
                    Description:
                    <StyledUnorderedList>
                        <StyledListItem>Performed diverse responsibilities including cashiering, stocking, and providing
                            high-quality customer service in a fast-paced retail environment
                        </StyledListItem>
                        <StyledListItem>Processed 100 customer transactions per day while maintaining accuracy and efficiency</StyledListItem>
                        <StyledListItem>Stocked and organized over 100 grocery and specialty items daily to ensure shelves were full
                            and displays visually appealing
                        </StyledListItem>
                    </StyledUnorderedList>
                </StyledListItem>
                <StyledListItem>
                    <strong>Boston University Fitness and Recreation Center</strong> (Boston, MA) - <em>Climbing
                    Attendant/Climbing Instructor</em> <br/>
                    Sep. 2023 - Present <br/><br/>
                    Description:
                    <StyledUnorderedList>
                        <StyledListItem>Supervised the rock wall, ensured climber safety, enforced policies, and instructed children
                            ages 5–12 in climbing techniques
                        </StyledListItem>
                    </StyledUnorderedList>
                </StyledListItem>
                <StyledListItem>
                    <strong>Castle Square Tenants Organization Square Tech</strong> (Boston, MA) - <em>Technology and
                    Business Intern</em> <br/>
                    July 2020 - Aug. 2020 & July 2021 - Aug. 2021 <br/><br/>
                    Description:
                    <StyledUnorderedList>
                        <StyledListItem>Explored topics such as PC hardware, game design (Ren'Py, RPG Maker), Scratch programming,
                            and business fundamentals by creating tech projects and delivering presentations, while
                            participating in financial literacy and youth development workshops
                        </StyledListItem>
                        <StyledListItem>Created 2 final tech projects and delivered 2 presentations to peers and instructors to
                            showcase skills in PC hardware, game design, and programming
                        </StyledListItem>
                        <StyledListItem>Participated in 6-8 financial literacy and youth development workshops and applied skills in
                            budgeting, entrepreneurship, and teamwork
                        </StyledListItem>
                    </StyledUnorderedList>
                </StyledListItem>
            </StyledUnorderedList>
        </StyledMain>
    );
}