import React from "react";

const Home = () => {
  return (
    <div className="mt-5">
      <div className="conatainer">
        <div className="add_btn mt-2">
          <button className="btn btn-primary">Add Data</button>
        </div>
        <table class="table">
          <thead>
            <tr className="table-dark">
              <th scope="col">id</th>
              <th scope="col">Username</th>
              <th scope="col">email</th>
              <th scope="col">Job</th>
              <th scope="col">Number</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1</th>
              <td>Sandip pawar</td>
              <td>pawarsandip2125@gmail.com</td>
              <td>software developer</td>
              <td>916212363</td>
            </tr>

            <td className= "d-flex justify-content-center btn-group align-center padding:10px;mt-5 margin:100px;"> 
                <div className="mt-5 padding:10px" ></div>   
                <button className="btn btn-success">read</button>
                <button className="btn btn-primary">update</button>
                <button className="btn btn-danger">Delete</button>
            </td>

            <tr>
              <th scope="row">1</th>
              <td>Sandip pawar</td>
              <td>pawarsandip2125@gmail.com</td>
              <td>software developer</td>
              <td>916212363</td>
            </tr>

            <td className= "btn btn-group align-center padding:10px;mt-5 margin:100px;"> 
                <div className="mt-5 padding:10px" ></div>   
                <button className="btn btn-success">read</button>
                <button className="btn btn-primary">update</button>
                <button className="btn btn-danger">Delete</button>
            </td>
            
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;
