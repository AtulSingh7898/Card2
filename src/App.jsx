import React from "react";
import Card from "./Components/Card";
import Buttons from "./Components/Buttons";

const App = () => {
  return (
    <div className=" h-260 bg-slate-200 w-380 p-5 flex flex-col gap-2">
      <div className="h-200 w-200 flex gap-8 ml-20">
        <div className="flex gap-6 ml-20 ">
          <Card
            icon="2b222062-9e7c-435a-b651-bb548a2f0e7a.jpg"
            title="Sed Volutpat vitea id eleifend Commond.."
            description="Interdum pretium porttitor nibh cursus.."
            time="Mon, 21, des 2020 14:57 GMT"
            image="bruno-bd-Vvp7NFkDyPk-unsplash.jpg"
          />
        </div>

        <div className="flex gap-2">
          <Card
            icon="2b222062-9e7c-435a-b651-bb548a2f0e7a.jpg"
            title="Risus natoque porta eget vestibulum.."
            description="Interdum pretium porttitor nibh cursus.."
            time="Mon, 21, des 2020 14:57 GMT"
            image="land-o-lakes-inc-9w6Qb-dqBwE-unsplash.jpg"
          />
        </div>

        <div className="flex gap-2">
          <Card
            icon="2b222062-9e7c-435a-b651-bb548a2f0e7a.jpg"
            title="concise communication or identification.."
            description="Interdum pretium porttitor nibh cursus.."
            time="Mon, 21, des 2020 14:57 GMT"
            image="land-o-lakes-inc-iFx1WMvjvpw-unsplash.jpg"
          />
        </div>
      </div>
      <div>
        
      </div>

      <div className="h-200 w-200 flex gap-8 ml-20">
        <div className="flex gap-6 ml-20 ">
          <Card
            icon="2b222062-9e7c-435a-b651-bb548a2f0e7a.jpg"
            title="illustrated card used to send personalized.."
            description="Interdum pretium porttitor nibh cursus.."
            time="Mon, 21, des 2020 14:57 GMT"
            image="willian-justen-de-vasconcellos-hBEIZOrIpRs-unsplash.jpg"
          />
        </div>

        <div className="flex gap-2">
          <Card
            icon="2b222062-9e7c-435a-b651-bb548a2f0e7a.jpg"
            title="un-enveloped card, featuring an, image.."
            description="Interdum pretium porttitor nibh cursus.."
            time="Mon, 21, des 2020 14:57 GMT"
            image="land-o-lakes-inc-Myx04QnYtqE-unsplash.jpg"
          />
        </div>

        <div className="flex gap-2">
          <Card
            icon="2b222062-9e7c-435a-b651-bb548a2f0e7a.jpg"
            title="Sed Volutpat vitea id eleifend Commond.."
            description="Interdum pretium porttitor nibh cursus.."
            time="Mon, 21, des 2020 14:57 GMT"
            image="willian-justen-de-vasconcellos-hBEIZOrIpRs-unsplash.jpg"
          />
        </div>
      </div>
      <div>
        
      </div>
      <Buttons/>
    </div>
  );
};

export default App;
