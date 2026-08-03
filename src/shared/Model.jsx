export default function Model({closeModel}) {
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
            {/* <input
              onChange={(eo) => {
                setRsestPassword(eo.target.value);
              }}
              required
              placeholder="email:"
              type="email"
            />
            <button
              onClick={(eo) => {
                resetPassBTN(eo);
              }}
            >
              Reset Password
            </button>
            {resetEmail && (
              <p className="reset-email">
                Please check your email to reset your password
              </p>
            )} */}
          </form>
</div>
  )
}