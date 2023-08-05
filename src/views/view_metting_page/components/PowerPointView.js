import React from 'react';
import { Presentation, Slide, Text } from 'react-pptx';


const PowerPointView = ({ src }) => {

    // const filePath1 ='http://3.108.66.9/storage/uploadedFiles/0436c98b-7d3f-42c9-97f4-037c3089a430.ppt'; 
    return (
      <Presentation>
        <Slide>
          <Text>{`Slide 1 Content for ${src="http://3.108.66.9/storage/uploadedFiles/0436c98b-7d3f-42c9-97f4-037c3089a430.ppt"}`}</Text>
        </Slide>
        <Slide>
          <Text>{`Slide 2 Content for ${src}`}</Text>
        </Slide>
        {/* Add more slides as needed */}
      </Presentation>
    );
  };
  
  export default PowerPointView;