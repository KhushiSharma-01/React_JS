#Note
1. First letter of the component must be capital
2. Diffing algo and reconciliation 
3. Only one component(function) allowed to default export
4. Wrap named export component in {}

```const Demo=()=>{
  return "hello world"
}
export{Demo}

## Hooks
1. Hoooks are functions(predefined)
2. Hooks allows to use state and other features without writing a class
3. There is two rules to use Hooks 
- Only call Hooks at the top level :- Do not call hooks inside loops, conditions or nested 
- Only call Hooks from react function
component ke andar ki hooks defined hoga

**Imp  Note :- We cannot rerender or update the value or state declared in normal js variable

setCount((prev)=>): Here prev target the latest previous value of the state.
prev me previous value store hota h


spread opeartor in Js helps to destructure the array

multi counter - ek hi use state se multiple counter

## useEffect hook - It is used to manage all the life cycle methods alone.
> most of the time used for api fetching 

> useEffect will take two parameters one is callback function and second is array dependency.
> dependency array empty h page refresh krne pr ek baar chalega
> If the dependency array is empty then it will mount only once when the page reload for the first time.

> pehle render hoga tab useeffect ke andar jayega
> pehle render then mount