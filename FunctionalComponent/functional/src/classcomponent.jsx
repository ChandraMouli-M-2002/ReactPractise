import React, { Component } from 'react'

export  class classcom extends Component {
 constructor(props){
    super(props);
    this.state={
      first:0,
      second:100,
    }

    this.handleClick1=this.handleClick1.bind(this);
 }

 handleClick1(){
  this.setState({first:this.state.first +1});
  // It will not work,because of class based components,basically the setState method will available in the class , but not 
  //in the method created in the class

  // to make it work we have to bind it
 }

 componentDidMount(){
  //like useEffect with empty array
  console.log("Data Received once")
 }

 componentDidUpdate(prevProps,prevState){
   if(prevState.first !== this.state.first){
      console.log("first number updated")
   }
 }

  render() {
    return (
      <div>
        <h1>first: {this.state.first}</h1>
        <h1>second: {this.state.second}</h1>
        <button onClick={()=>this.setState({first:this.state.first +1})}>Add First by inline</button>
        <button onClick={this.handleClick1}>Add First by method</button>
        <button onClick={()=>this.setState({second:this.state.second +1})}>Add Second</button>
      </div>
    )
  }
}

export default classcom