export default function Model({closeModel, children}) {
  return (
<div className="parent-model">
  <form className={`model`}>
            <div
              className="close"
              onClick={() => {
            closeModel()
              }}
            >
              X
            </div>
             {children}
          </form>
</div>
  )
}