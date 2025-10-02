import { useState, useEffect, Fragment, useRef } from "react"
import Item from "../components/Item"
import { useProduct } from "../context/ProductContext"



/*
function twoSumSorted(arr, target) {
  let left = 0
  let right = arr.length - 1
  while (left < right) {
    const sum = arr[left] + arr[right]
    console.log(sum)
    if (sum === target) {
      return [left, right]
    } else if (sum < target) {
      left++
    } else {
      right--
    }
  }
  return []
}
console.log(twoSumSorted([2, 3, 4, 5, 6, 8, 9, 10, 11], 21))
*/



/*
function threeSum(nums) {
  const results = []
  nums.sort((a, b) => a - b);

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue
    let left = i + 1
    let right = nums.length - 1
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right]
      if (sum === 0) {
        results.push([nums[i], nums[left], nums[right]])
        while (left < right && nums[left] === nums[left + 1]) left++
        while (left < right && nums[right] === nums[right + 1]) right--
        left++
        right--
      } else if (sum < 0) {
        left++
      } else {
        right--
      }
    }
  }
  return results
}
console.log(threeSum([-1, 0, 1, 2, -1, -4]))
*/



/*
function removeDup(arr) {
  return arr.filter((ele, idx) => arr.indexOf(ele) === idx).sort((b, a) => b - a)
}
function flatten(arr) {
  const results = []
  for (let i of arr) {
    if (Array.isArray(i)) {
      results.push(...flatten(i))
    } else {
      results.push(i)
    }
  }
  return removeDup(results)
}
console.log(flatten([3, 1, [2, [3, [4, 1]], 5]]))
*/










function returnWinner(myMap) {
  console.log(myMap)

  for (let key of myMap.keys()) {
    console.log('heheh')
    console.log(`${key}: ${myMap.get(key)}`);
  }
}


function firstUniqueChar(str) {
  const myMap = new Map()
  console.log(1)
  for (let i of str) {
    myMap[i] = (myMap[i] || 0) + 1
    console.log(i)
  }
  console.log(2)
  console.log(myMap)
  for (let key of myMap) {
    console.log(key)
  }
  console.log(3)
}
firstUniqueChar("aabccbd")











/*
const myMap = new Map()

myMap.set("a", 2)
myMap.set('b', 1)
myMap.set('c', 2)


for (let key of myMap.keys()) {
  if (myMap.get(key) === 1) console.log(key)
}

*/








function Home() {

  const { dispatch } = useProduct()

  async function getItems() {
    /*const data = await fetch('https://fakestoreapi.in/api/products')*/
    const data = await fetch('https://dummyjson.com/products/')

    const { products } = await data.json()
    setItems(products)

    /*console.log(products)*/
  }

  useEffect(() => {
    getItems()
  }, [])

  const [items, setItems] = useState([])
  const [value, setValue] = useState('')
  const [debounceVal, setdebounceVal] = useState('')


  const timerId = useRef(null)

  useEffect(() => {
    clearTimeout(timerId.current)

    timerId.current = setTimeout(() => {
      setdebounceVal(value)
      //console.log('Here is were the call to the api is executed', value)
    }, 500)

    return () => clearTimeout(timerId.current)
  }, [value])


  function searchValue(e) {
    setValue(e.target.value)
  }




  return (
    <div className="homepage">
      <div className="homepage__hero">
        <div className="homepage__hero--message">
          <h2>Mejora tus <span>noches de cine</span></h2>
          <p>Televisores inteligentes con Alexa</p>
        </div>
      </div>

      <div className="homepage__search">
        <h4>search list</h4>
        <input type="text" value={value} onChange={searchValue} />
        <p>{debounceVal}</p>

      </div>



      <div className="homepage__products container">

        {items.map((it) => {
          return <Fragment key={it.id}>

            <Item it={it} dispatch={dispatch} />
          </Fragment>
        })}

      </div>
    </div>
  )
}

export default Home
