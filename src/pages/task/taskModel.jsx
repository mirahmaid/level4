import ReactLoading from "react-loading";
import Model from "shared/Model";

export default function TaskModel({
  closeModel,
  datailsInput,
  titleInput,
  submitBTN,
  addBTN,
  title, 
  subTask,
  array,
  showLoading
}) {
  return (
    <Model closeModel={closeModel}>
      <div className="task-model">
        <input
          required
          placeholder="task"
          type="text"
          onChange={(eo) => {
            titleInput(eo);
          }}
          value={title}
        />
        <div className="sub-task">
          <input
            onChange={(eo) => {
              datailsInput(eo);
            }}
            required
            placeholder="sub task"
            type="text"
            value={subTask}
          />
          <button
            onClick={(eo) => {
              addBTN(eo);
            }}
          >
            add
          </button>
        </div>
        {array.map((item) => (
          <li key={item}>{item}</li>
        ))}
        <button
          onClick={async (eo) => {
            submitBTN(eo);
          }}
        >
          {showLoading ? (
            <ReactLoading
              type={"spokes"}
              color={"white"}
              height={20}
              width={20}
            />
          ) : (
            "Submit"
          )}
        </button>
      </div>
    </Model>
  );
}