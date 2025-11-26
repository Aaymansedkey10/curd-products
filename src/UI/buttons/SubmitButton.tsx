const SubmitButton = ({isLoading} : {isLoading: boolean}) => {
  return (
      <div className="form-submit-button text-center mt-3">
          <button
              type='submit'
              disabled={isLoading}
              className="bg-blue-secondary text-white font-bold py-1 px-4 rounded cursor-pointer hover:bg-blue-primary transition-all duration-300"
          >
              {isLoading ? "loading" : "submit"}
          </button>
      </div>
  )
}

export default SubmitButton