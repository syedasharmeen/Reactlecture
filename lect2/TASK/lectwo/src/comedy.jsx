import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import Card from './netflix';
function COM() {


    const cardData = [
        {
          imgsrc: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.hindustantimes.com%2Fimg%2F2021%2F03%2F31%2F1600x900%2Fhera_pheri_s_1617170067130_1617170073988.jpg&f=1&nofb=1&ipt=e0b6952fee946f5164e4791c2a0daf580f70ceb21ddc2829758f59f7d20bbd2f",
          title: "heera pheeri",
          name: "Two tenants and a landlord look for answers to all their money problems - but when their opportunity arrives, will they know what to do with it?.",
          link: "https://www.imdb.com/video/vi2306652953/?playlistId=tt0242519&ref_=tt_ov_ov_vi"
        },
        {
          imgsrc: "https://static.toiimg.com/thumb/msid-104912751,width-400,resizemode-4/104912751.jpg",
          title: "Dunki",
          name: "When his friends in Punjab struggle to clear the immigration process, an ex-soldier guides them on a risky journey to enter the UK without permission.",
          link: "https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi"
        },
        {
          imgsrc: "https://assets.gadgets360cdn.com/pricee/assets/product/202206/MV5BNTFjMGVlZDQtN2M2ZS00N2UxLTgyYjItN2YzYWIyOTQyNjFiXkEyXkFqcGdeQXVyOTI3MzI4MzA._V1__1655912225.jpg?downsize=680:*",
          title: "Jawan",
          name: "A prison warden recruits inmates to commit outrageous crimes that shed light on corruption and injustice - and that lead him to an unexpected reunion.",
          link: "https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi"
        }
      ];
    
      return (
   
        <div>
          <div className="container">
            <div className="row">
              {cardData.map((card, index) => (
                <div className="col-md-4" key={index}>
                  <Card imgsrc={card.imgsrc} title={card.title} name={card.name} link={card.link}></Card>
                </div>
              ))}
            </div>
          </div>
        </div>
        

      );
    }





export default COM;
