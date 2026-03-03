import {useState} from "react";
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

const StyledCalculator = styled.div`
    border: calc(2px + 1vw) dotted #de4eae;
    background-color: #f7bee4;
    width: 100%;
    font: normal normal normal calc(2px + 1vw) "Gill Sans", Helvetica, Arial, sans-serif;
    margin: 10% 0;
    padding: 5%;

    @media screen and (max-width: 1000px) {
        border: calc(2px + 1vw) dotted #de4eae;
        background-color: #f7bee4;
        width: 100%;
        font: normal normal normal calc(2px + 1vw) "Gill Sans", Helvetica, Arial, sans-serif;
        margin: 20% 0;
        padding: 15%;
    }

    @media screen and (max-width: 750px) {
        border: calc(2px + 1vw) dotted #de4eae;
        background-color: #f7bee4;
        width: 100%;
        font: normal normal normal calc(2px + 1vw) "Gill Sans", Helvetica, Arial, sans-serif;
        margin: 20% 0;
        padding: 20%;
    }
`

const StyledH4 = styled.h4`
    font-size: calc(2px + 1.3vw);
`

const StyledInputs = styled.div`
    display: flex;
    flex-direction: column;
    margin: 5%;
`

const StyledLabel = styled.label`
    margin: 2% auto;
`

const StyledInput = styled.input`
    width: 20%;
    margin: auto;
    padding: 3%;
`

const StyledButtons = styled.div`
    text-align: center;
`

const StyledButton = styled.button`
    border-radius: 25%;
    font-size: calc(2px + 1.3vw);
    margin: 0 0.5%;
    border: 2px solid #de26ad;
    background-color: #ffe8f9;
`

const StyledOutput = styled.h3<{output: number}>`
    color: ${(props) =>(props.output < 0 ? "red" : "black")};
    text-align: center;
    margin: 2% 0;
    font: normal normal normal calc(2px + 1.85vw) "Gill Sans", Helvetica, Arial, sans-serif;
`

export default function Projects() {
    const [input1, setInput1] = useState("");
    const [input2, setInput2] = useState("");
    const [output, setOutput] = useState(0);

    function doAdd(){
        setOutput(Number(input1)+Number(input2));
    }

    function doSub(){
        setOutput(Number(input1)-Number(input2));
    }

    function doMul(){
        setOutput(Number(input1)*Number(input2));
    }

    function doDiv(){
        setOutput(Number(input1)/Number(input2));
    }

    function doPow(){
        //  raise the value of the first input to the value of the second input using for loops for negative and positive exponents
        let result = 1;
        if (Number(input2) < 0) {
            for (let i = 1; i <= Math.abs(Number(input2)); i++) {
                result *= Number(input1);
            }
            result = 1/result;
        } else {
            for (let i = 1; i <= Number(input2); i++) {
                result *= Number(input1);
            }
        }

        setOutput(result);
    }

    function doClear(){
        setInput1("");
        setInput2("");
        setOutput(0);
    }


    return (
        <StyledMain>
            <title>Projects | Resume</title>
            <StyledH3>Projects</StyledH3>

            <StyledCalculator>
                <StyledH4>Calculator: </StyledH4>
                {/*Calculator inputs*/}
                <StyledInputs>
                    <StyledLabel htmlFor="first-number">First Number:</StyledLabel>
                    <StyledInput
                        id={`first-number`}
                        value={input1}
                        onChange={(e)=>setInput1(e.target.value)}
                    />
                    <StyledLabel htmlFor="second-number">Second Number:</StyledLabel>
                    <StyledInput
                        id={`second-number`}
                        value={input2}
                        onChange={(e)=>setInput2(e.target.value)}
                    />

                </StyledInputs>

                {/*Calculator buttons*/}
                <StyledButtons>
                    <StyledButton onClick={doAdd}> + </StyledButton>
                    <StyledButton onClick={doSub}> - </StyledButton>
                    <StyledButton onClick={doMul}> * </StyledButton>
                    <StyledButton onClick={doDiv}> / </StyledButton>
                    <StyledButton onClick={doPow}> ** </StyledButton>
                    <StyledButton onClick={doClear}>Clear</StyledButton>
                </StyledButtons>

                {/*Calculator output text*/}
                <StyledOutput output={output}>{output}</StyledOutput>
            </StyledCalculator>
        </StyledMain>
    );
}