import React from 'react';
import { Presentation, Slide, Text } from 'react-pptx';


const PowerPointView = ({ src }) => {
    return (
      <Presentation>
        <Slide>
          <Text>{`Slide 1 Content for ${src}`}</Text>
        </Slide>
        <Slide>
          <Text>{`Slide 2 Content for ${src}`}</Text>
        </Slide>
        {/* Add more slides as needed */}
      </Presentation>
    );
  };
  
  export default PowerPointView;