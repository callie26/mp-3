import Header from "./components/Header.tsx";
import Nav from "./components/Nav.tsx";
import Footer from "./components/Footer.tsx";
import {createBrowserRouter, Route, RouterProvider, Routes} from "react-router";
import Home from "./components/mains/Home.tsx";
import Education from "./components/mains/Education.tsx";
import WorkExperience from "./components/mains/WorkExperience.tsx";
import VolunteerExperience from "./components/mains/VolunteerExperience.tsx";
import AdditionalSkills from "./components/mains/AdditionalSkills.tsx";
import Projects from "./components/mains/Projects.tsx";
import styled from "styled-components";


const StyledPageWrapper=styled.div`
    width: 80vw;
    margin: 0 auto;
`

const StyledNavMain=styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;

    @media screen and (max-width: 750px) {
        display: flex;
        flex-direction: column;
    }
`

function Root() {
    return(
        <>
            <StyledPageWrapper>
                <Header />
                <StyledNavMain>
                    <Nav/>
                    <Routes>
                        <Route
                            path={"/"}
                            element={<Home/>}
                        />
                        <Route
                            path={"/education.html"}
                            element={<Education/>}
                        />
                        <Route
                            path={"/work-experience.html"}
                            element={<WorkExperience/>}
                        />
                        <Route
                            path={"/projects.html"}
                            element={<Projects/>}
                        />
                        <Route
                            path={"/volunteer-experience.html"}
                            element={<VolunteerExperience/>}
                        />
                        <Route
                            path={"/additional-skills.html"}
                            element={<AdditionalSkills/>}
                        />
                    </Routes>
                </StyledNavMain>
                <Footer/>
            </StyledPageWrapper>
        </>
    )
}

const router = createBrowserRouter(
    [{path:"*", Component:Root}]
)

export default function App() {
      return (
        <>
            <RouterProvider router={router} />
        </>
      )
}

