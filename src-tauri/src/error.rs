use serde::{Deserialize, Serialize};
use thiserror::Error;


#[derive(Error, Serialize, Deserialize, Debug)]
pub enum CommandError {
    #[error("Docker API error: {0}")]
    DockerError(String),
    #[error("unexpectedError error: {0}")]
    UnexpectedError(String)
}