import React from 'react';
import { Tooltip } from 'react-tooltip'; // Import Tooltip from react-tooltip

const ToolTipWrap = () => {
  return (
    <div className="flex justify-center items-center mt-8">
      {/* Trigger Element */}
      <a data-tooltip-id="my-tooltip" data-tooltip-content="Hello world!" className="text-4xl cursor-pointer">
        ◕‿‿◕
      </a>

      {/* Tooltip Component */}
      <Tooltip id="my-tooltip" place="top" effect="solid" />
    </div>
  );
};

export default ToolTipWrap;